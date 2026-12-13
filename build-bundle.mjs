import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const rootDir = process.cwd();
const dataDir = path.join(rootDir, 'data');

const readJson = (file) => {
  const full = path.join(dataDir, file);
  if (!fs.existsSync(full)) {
    throw new Error(`File data wajib tidak ditemukan: data/${file}`);
  }
  return JSON.parse(fs.readFileSync(full, 'utf8'));
};

const taxonomy = readJson('mechanic-taxonomy.json');
const staticData = readJson('heroes.static.json');
const patchData = readJson('meta.patch.json');
const itemsData = readJson('items.json');
const emblemsData = readJson('emblems.json');

// Sinkronisasi metadata agregat
const heroList = Object.values(staticData.heroes || {});
staticData.totalHeroes = heroList.length;
staticData.enrichedCount = heroList.filter(h => h.enriched).length;
staticData.batch1EnrichedCount = staticData.enrichedCount;
patchData.totalHeroes = heroList.length;
itemsData.totalItems = (itemsData.items || []).length;

fs.writeFileSync(path.join(dataDir, 'heroes.static.json'), JSON.stringify(staticData, null, 2), 'utf8');
fs.writeFileSync(path.join(dataDir, 'meta.patch.json'), JSON.stringify(patchData, null, 2), 'utf8');
fs.writeFileSync(path.join(dataDir, 'items.json'), JSON.stringify(itemsData, null, 2), 'utf8');

const bundleJs = `// AUTO-GENERATED ANTI-CORS BUNDLE FROM data/*.json
// Jalankan "node build-bundle.mjs" setelah mengubah file JSON di data/
(function (global) {
  global.__MLBB_DATA__ = {
    taxonomy: ${JSON.stringify(taxonomy)},
    staticData: ${JSON.stringify(staticData)},
    patchData: ${JSON.stringify(patchData)},
    itemsData: ${JSON.stringify(itemsData)},
    emblemsData: ${JSON.stringify(emblemsData)}
  };
})(typeof window !== 'undefined' ? window : globalThis);
`;

fs.writeFileSync(path.join(dataDir, 'bundle.data.js'), bundleJs, 'utf8');
console.log(`[build-bundle] data/bundle.data.js diperbarui (${(Buffer.byteLength(bundleJs, 'utf8') / 1024).toFixed(1)} KB).`);

// Bangun single-file standalone dist/index.html untuk deploy statis (Netlify / offline)
const htmlSrcPath = path.join(rootDir, 'mlbb-draft-picker.html');
const distDir = path.join(rootDir, 'dist');
fs.mkdirSync(distDir, { recursive: true });

const htmlSrc = fs.readFileSync(htmlSrcPath, 'utf8');
const scriptTag = '<script src="data/bundle.data.js"></script>';
if (!htmlSrc.includes(scriptTag)) {
  throw new Error(`Tag "${scriptTag}" tidak ditemukan di mlbb-draft-picker.html`);
}
const safeInlineJs = bundleJs.replace(/<\/script/gi, '<\\/script');
const distHtml = htmlSrc.replace(scriptTag, () => `<script>\n${safeInlineJs}\n  </script>`);
const distIndexPath = path.join(distDir, 'index.html');
fs.writeFileSync(distIndexPath, distHtml, 'utf8');
console.log(`[build-bundle] dist/index.html diperbarui (${(Buffer.byteLength(distHtml, 'utf8') / 1024).toFixed(1)} KB, standalone).`);

// Jalankan validator otomatis
execFileSync('node', [path.join(rootDir, 'validate-data.mjs')], { stdio: 'inherit' });
