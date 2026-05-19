/**
 * electron-builder outputs .appx (MSIX-compatible).
 * Windows users expect a .msix file — this copies each .appx to a matching .msix.
 */
const fs = require('fs');
const path = require('path');

const releaseDir = path.join(__dirname, '..', 'release');

if (!fs.existsSync(releaseDir)) {
  console.error('No release/ folder. Run: npm run electron:build:msix');
  process.exit(1);
}

const appxFiles = fs.readdirSync(releaseDir).filter((f) => f.endsWith('.appx'));

if (appxFiles.length === 0) {
  console.error('No .appx file in release/. Build on Windows 10+ with: npm run electron:build:msix');
  process.exit(1);
}

for (const appx of appxFiles) {
  const msix = appx.replace(/\.appx$/i, '.msix');
  const from = path.join(releaseDir, appx);
  const to = path.join(releaseDir, msix);
  fs.copyFileSync(from, to);
  console.log(`Created: release/${msix}`);
}

console.log('\nDone. Share the .msix file with Windows users.');
