import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const dataDir = path.join(rootDir, 'data');

const requiredFiles = [
  'mechanic-taxonomy.json',
  'heroes.static.json',
  'meta.patch.json',
  'items.json',
  'emblems.json',
  'bundle.data.js'
];

const errors = [];
const warnings = [];

for (const f of requiredFiles) {
  const full = path.join(dataDir, f);
  if (!fs.existsSync(full)) {
    errors.push(`File wajib tidak ditemukan: data/${f}`);
  }
}

if (errors.length > 0) {
  console.error('VALIDASI GAGAL (file hilang):');
  errors.forEach(e => console.error('  [ERR]', e));
  process.exit(1);
}

const readJson = (f) => JSON.parse(fs.readFileSync(path.join(dataDir, f), 'utf8'));
const taxonomy = readJson('mechanic-taxonomy.json');
const staticData = readJson('heroes.static.json');
const patchData = readJson('meta.patch.json');
const itemsData = readJson('items.json');
const emblemsData = readJson('emblems.json');

const validTagSet = new Set(Object.keys(taxonomy.mechanicTags || {}));
const validWinCondSet = new Set(Object.keys(taxonomy.winConditions || {}));
const validLanes = ['EXP', 'Jungle', 'Mid', 'Gold', 'Roam'];
const validViabilities = new Set(['primary', 'flex', 'situational']);
const validSeverities = new Set(['hard', 'soft']);

const itemIds = new Set((itemsData.items || []).map(i => i.id));
const itemMap = Object.fromEntries((itemsData.items || []).map(i => [i.id, i]));
const antiHealItems = new Set(['dominance_ice', 'glowing_wand', 'sea_halberd']);
const critOnlyItems = new Set(['berserkers_fury', 'haas_claws', 'great_dragon_spear']);
const manaOnlyItems = new Set(['enchanted_talisman', 'clock_of_destiny']);
const expensiveCarryItems = new Set(['blade_of_despair', 'holy_crystal', 'berserkers_fury', 'demon_hunter_sword', 'golden_staff', 'malefic_gun', 'sky_piercer']);
const zeroManaHeroIds = new Set([
  'balmond', 'alucard', 'alice', 'fanny', 'hilda', 'lapu_lapu', 'gatotkaca', 'argus',
  'martis', 'hanzo', 'kimmy', 'badang', 'guinevere', 'xborg', 'dyrroth', 'masha',
  'baxia', 'wanwan', 'silvanna', 'yu_zhong', 'khaleed', 'paquito', 'phoveus', 'aulus',
  'yin', 'julian', 'fredrinn', 'joy', 'arlott', 'cici', 'lukas', 'suyou', 'kalea',
  'sora', 'marcel', 'hirara', 'benedetta', 'minotaur', 'johnson', 'ling', 'hayabusa', 'granger', 'terizla'
]);
const noUltHeroIds = new Set(['dori', 'julian']);
const emblemSets = new Set(Object.keys(emblemsData.emblemSets || {}));
const t1Set = new Set(Object.keys((emblemsData.talents && emblemsData.talents.tier1) || {}));
const t2Set = new Set(Object.keys((emblemsData.talents && emblemsData.talents.tier2) || {}));
const coreSet = new Set(Object.keys((emblemsData.talents && emblemsData.talents.core) || {}));

const heroList = Object.values(staticData.heroes || {});
const heroMap = staticData.heroes || {};
const patchMap = patchData.heroes || {};

// 1. Uniqueness checks
const seenIds = new Set();
const seenNames = new Set();
const seenOrders = new Set();
for (const h of heroList) {
  if (!h.id || typeof h.id !== 'string') errors.push(`Hero tanpa id valid: ${JSON.stringify(h)}`);
  if (seenIds.has(h.id)) errors.push(`Duplikat id: ${h.id}`);
  seenIds.add(h.id);

  if (!h.name) errors.push(`Hero ${h.id} tanpa name`);
  if (seenNames.has(h.name)) errors.push(`Duplikat name: ${h.name}`);
  seenNames.add(h.name);

  if (typeof h.order !== 'number') errors.push(`Hero ${h.id} order bukan number`);
  if (seenOrders.has(h.order)) errors.push(`Duplikat order: ${h.order} (${h.id})`);
  seenOrders.add(h.order);
}

// Check meta.patch.json completeness
for (const id of seenIds) {
  if (!patchMap[id]) errors.push(`Hero ${id} tidak ada di meta.patch.json`);
}
for (const pid of Object.keys(patchMap)) {
  if (!seenIds.has(pid)) errors.push(`Orphan hero di meta.patch.json: ${pid}`);
}

// 2. Schema, Tag Taxonomy, DamageProfile, PowerSpike, LaneProfiles, Emblem, Items
let enrichedCount = 0;
let patchVerifyCount = 0;
const counterLens = [];
const counteredByLens = [];
const synergyLens = [];
const viableLaneLens = [];

for (const h of heroList) {
  if (h.enriched) enrichedCount++;
  if (h.needsPatchVerification) patchVerifyCount++;

  // damageProfile
  const dp = h.damageProfile;
  if (!dp || typeof dp.phy !== 'number' || typeof dp.mag !== 'number' || typeof dp.true !== 'number') {
    errors.push(`${h.id}: damageProfile tidak lengkap`);
  } else {
    const sum = dp.phy + dp.mag + dp.true;
    if (Math.abs(sum - 1.0) > 0.02) {
      errors.push(`${h.id}: jumlah damageProfile phy+mag+true=${sum.toFixed(2)} (harus 1.00)`);
    }
    if (!['phy', 'mag', 'hyb', 'true'].includes(dp.dominant)) {
      errors.push(`${h.id}: damageProfile.dominant tidak valid: ${dp.dominant}`);
    }
    if ((h.id === 'gord' || h.id === 'karina') && dp.phy > 0) {
      errors.push(`${h.id}: masih memiliki phy > 0 pada damageProfile`);
    }
  }

  // powerSpike 1-10
  const ps = h.powerSpike;
  if (!ps) {
    errors.push(`${h.id}: powerSpike hilang`);
  } else {
    for (const k of ['early', 'mid', 'late']) {
      if (!Number.isInteger(ps[k]) || ps[k] < 1 || ps[k] > 10) {
        errors.push(`${h.id}: powerSpike.${k}=${ps[k]} harus integer 1-10`);
      }
    }
  }

  // teamSignals
  const ts = h.teamSignals;
  if (!ts) {
    errors.push(`${h.id}: teamSignals hilang`);
  } else {
    for (const f of ['durability', 'farmDependency', 'engageScore', 'peelScore', 'waveClearScore']) {
      if (typeof ts[f] !== 'number' || ts[f] < 1 || ts[f] > 10) {
        errors.push(`${h.id}: teamSignals.${f}=${ts[f]} harus angka 1-10`);
      }
    }
    if (typeof ts.frontlineWeight !== 'number' || ts.frontlineWeight < 0 || ts.frontlineWeight > 1.5) {
      errors.push(`${h.id}: teamSignals.frontlineWeight tidak valid: ${ts.frontlineWeight}`);
    }
    if (!ts.ccProfile || !Array.isArray(ts.ccProfile.hard) || !Array.isArray(ts.ccProfile.soft)) {
      errors.push(`${h.id}: teamSignals.ccProfile tidak lengkap`);
    }
  }

  // mechanicTags
  if (!Array.isArray(h.mechanicTags) || h.mechanicTags.length === 0) {
    errors.push(`${h.id}: mechanicTags kosong`);
  } else {
    const tagSeen = new Set();
    for (const tag of h.mechanicTags) {
      if (!/^[a-z0-9_]+$/.test(tag)) errors.push(`${h.id}: tag bukan snake_case: ${tag}`);
      if (!validTagSet.has(tag)) errors.push(`${h.id}: tag tidak terdaftar di mechanic-taxonomy.json: ${tag}`);
      if (tagSeen.has(tag)) warnings.push(`${h.id}: duplikat tag ${tag}`);
      tagSeen.add(tag);
    }
    if (h.enriched && h.mechanicTags.length < 5) {
      warnings.push(`${h.id} (Batch 1): mechanicTags hanya ${h.mechanicTags.length} (<5)`);
    }
  }

  // winConditions
  if (!Array.isArray(h.winConditions) || h.winConditions.length === 0) {
    errors.push(`${h.id}: winConditions kosong`);
  } else {
    for (const wc of h.winConditions) {
      if (!validWinCondSet.has(wc)) errors.push(`${h.id}: winCondition tidak dikenal: ${wc}`);
    }
  }

  // laneProfiles vs patch.tierByLane + Item/Emblem Mechanic Sanity-Checks
  const lp = h.laneProfiles || {};
  const lpEntries = Object.entries(lp);
  if (lpEntries.length === 0) errors.push(`${h.id}: laneProfiles kosong`);
  viableLaneLens.push(lpEntries.length);

  // Rule 1: Zero-mana hero consistency (except explicit non-mana edge cases like esmeralda/uranus who actually use mana!)
  if (zeroManaHeroIds.has(h.id)) {
    if (h.mechanicTags.includes('mana_hungry')) {
      errors.push(`${h.id}: hero non-mana tidak boleh memiliki tag 'mana_hungry'`);
    }
    if (h.emblemDefaults?.default?.set === 'Common') {
      errors.push(`${h.id}: hero non-mana tidak boleh memakai emblemDefaults.default.set='Common'`);
    }
  }

  let primaryCount = 0;
  const multiLaneCoreSigs = [];
  for (const [lane, prof] of lpEntries) {
    if (!validLanes.includes(lane)) errors.push(`${h.id}: laneProfiles key tidak valid: ${lane}`);
    if (!validViabilities.has(prof.viability)) errors.push(`${h.id}:${lane} viability tidak valid: ${prof.viability}`);
    if (prof.viability === 'primary') primaryCount++;

    const coreList = Array.isArray(prof.coreItems) ? prof.coreItems : [];
    if (new Set(coreList).size !== coreList.length) {
      errors.push(`${h.id}:${lane} coreItems memiliki duplikasi item: [${coreList.join(', ')}]`);
    }
    for (const it of coreList) {
      if (!itemIds.has(it)) {
        errors.push(`${h.id}:${lane} coreItem orphan: ${it}`);
        continue;
      }
      const itemObj = itemMap[it];
      const isXborgIqwException = (h.id === 'xborg' && it === 'ice_queen_wand');
      // Rule 3: Damage type vs item category (with xborg + ice_queen_wand exception)
      if (dp && dp.mag === 0 && itemObj.category === 'mag' && !isXborgIqwException) {
        errors.push(`${h.id}:${lane} (mag=0) tidak boleh memakai item Magic '${it}'`);
      }
      if (dp && dp.phy === 0 && itemObj.category === 'phy') {
        errors.push(`${h.id}:${lane} (phy=0) tidak boleh memakai item Physical '${it}'`);
      }
      // Rule 1b: Zero-mana hero cannot equip mana-only items
      if (zeroManaHeroIds.has(h.id) && manaOnlyItems.has(it)) {
        errors.push(`${h.id}:${lane} (non-mana) tidak boleh memakai item Mana '${it}'`);
      }
      // Rule 2: No-Ult hero cannot equip fleeting_time
      if (noUltHeroIds.has(h.id) && it === 'fleeting_time') {
        errors.push(`${h.id}:${lane} (tanpa Ultimate konvensional) tidak boleh memakai 'fleeting_time'`);
      }
    }

    // Rule 4: Golden Staff vs Crit clash & mm_crit / mm_trinity alignment
    if (coreList.includes('golden_staff') && coreList.some(id => critOnlyItems.has(id))) {
      errors.push(`${h.id}:${lane} bentrok pasif 'golden_staff' dengan item Crit [${coreList.join(', ')}]`);
    }
    if (prof.subArchetype === 'mm_crit' && !coreList.some(id => critOnlyItems.has(id) || id === 'windtalker')) {
      errors.push(`${h.id}:${lane} (mm_crit) wajib memiliki minimal 1 item Crit utama`);
    }
    if (prof.subArchetype === 'mm_trinity' && coreList.some(id => id === 'berserkers_fury' || id === 'haas_claws')) {
      errors.push(`${h.id}:${lane} (mm_trinity) tidak boleh membawa item Crit [${coreList.join(', ')}]`);
    }

    // Rule 5: Anti-Heal (Lifebane) & Magic Def redundancy
    const ahCount = coreList.filter(id => antiHealItems.has(id)).length;
    if (ahCount >= 2) {
      errors.push(`${h.id}:${lane} duplikasi item Anti-Heal/Lifebane [${coreList.join(', ')}]`);
    }
    if (coreList.includes('athena_shield') && coreList.includes('radiant_armor')) {
      errors.push(`${h.id}:${lane} redundansi athena_shield + radiant_armor di coreItems`);
    }

    // Rule 6: Roam economy
    if (lane === 'Roam' && prof.subArchetype !== 'roam_damage') {
      const badRoam = coreList.filter(id => expensiveCarryItems.has(id));
      if (badRoam.length > 0) {
        errors.push(`${h.id}:Roam (${prof.subArchetype}) tidak boleh memakai item carry mahal [${badRoam.join(', ')}]`);
      }
    }

    multiLaneCoreSigs.push({ lane, sig: `${prof.subArchetype}|${coreList.join(',')}` });

    const ph = patchMap[h.id];
    if (ph && ph.tierByLane) {
      const t = ph.tierByLane[lane];
      if (typeof t !== 'number') errors.push(`${h.id}: tierByLane.${lane} hilang di meta.patch.json`);
      else if (t < 3.0 && prof.viability === 'flex') {
        errors.push(`${h.id}: lane ${lane} masuk laneProfiles (${prof.viability}) tetapi tierByLane=${t} (<3.0)`);
      } else if (t < 3.0 && prof.viability === 'primary') {
        warnings.push(`${h.id}: primary lane ${lane} sedang off-meta (tierByLane=${t})`);
      }
    }
  }
  if (primaryCount !== 1) errors.push(`${h.id}: harus punya tepat 1 primary lane (ditemukan ${primaryCount})`);

  // Rule 7: Multi-lane differentiation (no identical coreItems across distinct lanes)
  if (multiLaneCoreSigs.length >= 2) {
    const seenSig = new Map();
    for (const x of multiLaneCoreSigs) {
      if (seenSig.has(x.sig)) {
        errors.push(`${h.id}: multi-lane ${seenSig.get(x.sig)} & ${x.lane} masih memiliki subArchetype & coreItems identik`);
      }
      seenSig.set(x.sig, x.lane);
    }
  }

  const ph = patchMap[h.id];
  if (ph && ph.tierByLane) {
    for (const lane of validLanes) {
      const t = ph.tierByLane[lane];
      if (t >= 3.5 && !lp[lane]) {
        errors.push(`${h.id}: tierByLane.${lane}=${t} (>=3.5) tidak ada di laneProfiles`);
      }
    }
  }

  // emblemDefaults sanity checks
  const edObj = h.emblemDefaults || {};
  for (const [k, v] of Object.entries(edObj)) {
    if (!emblemSets.has(v.set)) errors.push(`${h.id}: emblemDefaults.${k}.set tidak valid: ${v.set}`);
    if (!t1Set.has(v.t1)) errors.push(`${h.id}: emblemDefaults.${k}.t1 tidak valid: ${v.t1}`);
    if (!t2Set.has(v.t2)) errors.push(`${h.id}: emblemDefaults.${k}.t2 tidak valid: ${v.t2}`);
    if (!coreSet.has(v.core)) errors.push(`${h.id}: emblemDefaults.${k}.core tidak valid: ${v.core}`);
    if (k !== 'default' && !lp[k]) {
      errors.push(`${h.id}: emblemDefaults.${k} adalah entri off-lane (tidak ada di laneProfiles)`);
    }
    if (k === 'Jungle' && v.t2 !== 'Seasoned Hunter') {
      errors.push(`${h.id}: emblemDefaults.Jungle wajib t2='Seasoned Hunter'`);
    }
    if (k !== 'Jungle' && v.t2 === 'Seasoned Hunter') {
      errors.push(`${h.id}: emblemDefaults.${k} (non-Jungle) tidak boleh memakai 'Seasoned Hunter'`);
    }
    if (zeroManaHeroIds.has(h.id) && v.set === 'Common') {
      errors.push(`${h.id}: emblemDefaults.${k} (non-mana) tidak boleh memakai set 'Common'`);
    }
    if ((noUltHeroIds.has(h.id) || !h.mechanicTags.includes('ult_reliant')) && v.core === 'Temporal Reign') {
      errors.push(`${h.id}: emblemDefaults.${k} memakai 'Temporal Reign' tanpa tag 'ult_reliant'`);
    }
    const isRoamOnlyHero = Object.keys(lp).length === 1 && Boolean(lp.Roam);
    if (v.core === 'Focusing Mark' && k !== 'Roam' && !(k === 'default' && isRoamOnlyHero) && !h.roles.includes('Support')) {
      errors.push(`${h.id}: emblemDefaults.${k} (non-Roam/non-Support) tidak boleh memakai 'Focusing Mark'`);
    }
    if (k === 'Roam' && lp.Roam && (lp.Roam.subArchetype === 'roam_setter' || lp.Roam.subArchetype === 'roam_tank') && v.set === 'Assassin') {
      errors.push(`${h.id}: emblemDefaults.Roam (${lp.Roam.subArchetype}) tidak boleh memakai set 'Assassin'`);
    }
    if (dp && dp.mag === 0 && v.set === 'Mage') {
      errors.push(`${h.id}: emblemDefaults.${k} (mag=0) tidak boleh memakai set 'Mage'`);
    }
    if (dp && dp.phy === 0 && (v.set === 'Marksman' || v.t1 === 'Fatal')) {
      errors.push(`${h.id}: emblemDefaults.${k} (phy=0) tidak boleh memakai '${v.set}/${v.t1}'`);
    }
  }

  // 3. Relations: orphan, dup, self-ref, severity/weight, symmetry
  const rel = h.relations || {};
  const checkRelArr = (arr, kind) => {
    const localSeen = new Set();
    const ids = [];
    for (const item of (arr || [])) {
      const targetId = typeof item === 'string' ? item : item.id;
      if (!seenIds.has(targetId)) errors.push(`${h.id}.relations.${kind}: orphan reference '${targetId}'`);
      if (targetId === h.id) errors.push(`${h.id}.relations.${kind}: self-reference`);
      if (localSeen.has(targetId)) errors.push(`${h.id}.relations.${kind}: duplikat '${targetId}'`);
      localSeen.add(targetId);
      ids.push(targetId);

      if (typeof item === 'object') {
        if (kind !== 'synergies' && !validSeverities.has(item.severity)) {
          errors.push(`${h.id}.relations.${kind}->${targetId}: severity tidak valid '${item.severity}'`);
        }
        if (typeof item.weight !== 'number' || item.weight < 0.4 || item.weight > 1.0) {
          errors.push(`${h.id}.relations.${kind}->${targetId}: weight tidak valid ${item.weight}`);
        }
        if (h.enriched && (!item.reason || item.reason.trim().length < 10)) {
          errors.push(`${h.id}.relations.${kind}->${targetId}: reason kosong/terlalu pendek`);
        }
      } else if (h.enriched) {
        errors.push(`${h.id}.relations.${kind}->${targetId}: Batch 1 harus berbentuk objek berbobot`);
      }
    }
    return ids;
  };

  const cIds = checkRelArr(rel.counters, 'counters');
  const cbIds = checkRelArr(rel.counteredBy, 'counteredBy');
  const sIds = checkRelArr(rel.synergies, 'synergies');

  counterLens.push({ id: h.id, count: cIds.length });
  counteredByLens.push({ id: h.id, count: cbIds.length });
  synergyLens.push({ id: h.id, count: sIds.length });
}

// Cross-hero symmetry & contradiction checks
for (const a of heroList) {
  const getIds = (arr) => (arr || []).map(x => (typeof x === 'string' ? x : x.id));
  const aCounters = new Set(getIds(a.relations?.counters));
  const aCounteredBy = new Set(getIds(a.relations?.counteredBy));
  const aSynergies = new Set(getIds(a.relations?.synergies));

  for (const bid of aCounters) {
    const b = heroMap[bid];
    if (!b) continue;
    const bCounteredBy = new Set(getIds(b.relations?.counteredBy));
    const bCounters = new Set(getIds(b.relations?.counters));
    if (!bCounteredBy.has(a.id)) errors.push(`Asimetri counter: ${a.id} counters ${bid}, tapi ${bid}.counteredBy tidak memuat ${a.id}`);
    if (bCounters.has(a.id)) errors.push(`Kontradiksi: ${a.id} dan ${bid} saling meng-counter`);
  }
  for (const bid of aCounteredBy) {
    const b = heroMap[bid];
    if (!b) continue;
    const bCounters = new Set(getIds(b.relations?.counters));
    if (!bCounters.has(a.id)) errors.push(`Asimetri counteredBy: ${a.id} counteredBy ${bid}, tapi ${bid}.counters tidak memuat ${a.id}`);
  }
  for (const bid of aSynergies) {
    const b = heroMap[bid];
    if (!b) continue;
    const bSynergies = new Set(getIds(b.relations?.synergies));
    if (!bSynergies.has(a.id)) errors.push(`Asimetri synergy: ${a.id} synergies ${bid}, tapi ${bid}.synergies tidak memuat ${a.id}`);
  }
}

// Check dead rules in mlbb-draft-picker.html if present
const htmlPath = path.join(rootDir, 'mlbb-draft-picker.html');
if (fs.existsSync(htmlPath)) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  if (html.includes("'harith:Gold'") || html.includes("'helcurt:Jungle'")) {
    errors.push('Dead rule META_OFFLANE_RULES masih ada di mlbb-draft-picker.html');
  }
  if (html.includes("hero.id === 'popol_and_kupa'")) {
    errors.push('Dead branch popol_and_kupa:Roam masih ada di getHeroProfile');
  }
}

const calcStats = (arr) => {
  const sorted = [...arr].sort((a, b) => a.count - b.count);
  const sum = sorted.reduce((acc, x) => acc + x.count, 0);
  return {
    min: sorted[0],
    p25: sorted[Math.floor(sorted.length * 0.25)].count,
    median: sorted[Math.floor(sorted.length * 0.5)].count,
    p75: sorted[Math.floor(sorted.length * 0.75)].count,
    max: sorted[sorted.length - 1],
    avg: Number((sum / sorted.length).toFixed(1)),
    top3: sorted.slice(-3).reverse().map(x => `${x.id}:${x.count}`),
    bottom3: sorted.slice(0, 3).map(x => `${x.id}:${x.count}`)
  };
};

console.log('=== MLBB DATA VALIDATOR REPORT ===');
console.log(`Total Hero Unik       : ${heroList.length} (Schema v${staticData.schemaVersion}, Patch ${patchData.patchVersion})`);
console.log(`Batch Enriched        : ${enrichedCount} / ${heroList.length}`);
console.log(`Perlu Verifikasi Patch: ${patchVerifyCount} hero`);
console.log(`Total Mechanic Tags   : ${validTagSet.size} | Win Conditions: ${validWinCondSet.size}`);
console.log(`Total Items / Emblems : ${itemIds.size} items | ${emblemSets.size} emblem sets`);
console.log(`Errors                : ${errors.length}`);
console.log(`Warnings              : ${warnings.length}`);

const cStats = calcStats(counterLens);
const cbStats = calcStats(counteredByLens);
const sStats = calcStats(synergyLens);
console.log('\n--- Distribusi & Skew Relasi ---');
console.log(`counters    : min=${cStats.min.count}(${cStats.min.id}) | med=${cStats.median} | avg=${cStats.avg} | max=${cStats.max.count}(${cStats.max.id}) | top3=[${cStats.top3.join(', ')}]`);
console.log(`counteredBy : min=${cbStats.min.count}(${cbStats.min.id}) | med=${cbStats.median} | avg=${cbStats.avg} | max=${cbStats.max.count}(${cbStats.max.id}) | top3=[${cbStats.top3.join(', ')}]`);
console.log(`synergies   : min=${sStats.min.count}(${sStats.min.id}) | med=${sStats.median} | avg=${sStats.avg} | max=${sStats.max.count}(${sStats.max.id}) | top3=[${sStats.top3.join(', ')}]`);
console.log(`viableLanes : 1-lane=${viableLaneLens.filter(x => x === 1).length} | 2-lane=${viableLaneLens.filter(x => x === 2).length} | 3-lane=${viableLaneLens.filter(x => x === 3).length}`);

if (warnings.length > 0) {
  console.log('\n--- Warnings ---');
  warnings.slice(0, 20).forEach(w => console.log('  [WARN]', w));
  if (warnings.length > 20) console.log(`  ... (+${warnings.length - 20} lainnya)`);
}

if (errors.length > 0) {
  console.error('\n--- Errors ---');
  errors.forEach(e => console.error('  [ERR]', e));
  process.exit(1);
}

console.log('\nSTATUS: PASS (0 errors)');
