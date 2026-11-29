const fs = require('node:fs');
const core = fs.readFileSync('version.txt','utf8').trim();
const version = process.env.VERSION || '';
if (!/^\d+\.\d+\.\d+-(?:beta|rc)\.[1-9]\d*$/.test(version) || version.split('-')[0] !== core) throw new Error('Invalid prerelease version');
for (const file of ['abfahrt.js','abfahrt-config.js']) {
  const source = fs.readFileSync(file,'utf8');
  const old = "const APP_VERSION = '" + core + "';";
  if (!source.includes(old)) throw new Error('Version not found: ' + file);
  fs.writeFileSync(file,source.replace(old,"const APP_VERSION = '" + version + "';"));
}
const readme = fs.readFileSync('README.md','utf8');
if (!readme.includes('Entwicklungsversion: v' + core + '**')) throw new Error('README version not found');
fs.writeFileSync('README.md',readme.replace('Entwicklungsversion: v' + core + '**','Entwicklungsversion: v' + version + '**'));
fs.writeFileSync('version.txt',version + '\n');
