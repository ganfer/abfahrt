const fs = require('node:fs');
const version = fs.readFileSync('version.txt','utf8').trim();
const pattern = /^\d+\.\d+\.\d+(?:-(?:beta|rc)\.[1-9]\d*)?$/;
if (!pattern.test(version)) throw new Error('Invalid version.txt: ' + version);
for (const file of ['abfahrt.js','abfahrt-config.js']) {
  const actual = fs.readFileSync(file,'utf8').match(/const APP_VERSION = ['"]([^'"]+)['"]/)?.[1];
  if (actual !== version) throw new Error(file + ': expected ' + version + ', got ' + actual);
}
const readme = fs.readFileSync('README.md','utf8');
const dev = readme.match(/Entwicklungsversion: v([^\s*]+)/)?.[1];
if (dev !== version) throw new Error('README development version mismatch');
const stable = readme.match(/^\*\*Stabile Version: (v\d+\.\d+\.\d+)\*\*$/m)?.[1];
if (!stable) throw new Error('Invalid README stable version');
const { stableBadge } = require('./update-stable-readme.js');
if (!readme.includes(stableBadge(stable))) throw new Error('README Stable badge version mismatch');
const manifest = JSON.parse(fs.readFileSync('.release-please-manifest.json','utf8'));
if (manifest['.'] !== version.split('-')[0]) throw new Error('Release Please version mismatch');
console.log('Versions consistent: v' + version);
