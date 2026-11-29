const fs = require('node:fs');

function stableBadge(tag) {
  if (!/^v\d+\.\d+\.\d+$/.test(tag)) throw new Error('Expected a stable tag');
  return '[![Stable Release](https://img.shields.io/badge/Stable-' + tag + '-brightgreen.svg)](https://github.com/ganfer/abfahrt/releases/latest)';
}

function updateStableReadme(source, version) {
  const tag = 'v' + version;
  const badge = stableBadge(tag);
  const versionLine = /^\*\*Stabile Version: v\d+\.\d+\.\d+\*\*$/m;
  const badgeLine = /^\[!\[Stable Release\]\(https:\/\/img\.shields\.io\/(?:badge\/Stable-v\d+\.\d+\.\d+-brightgreen\.svg|github\/v\/release\/ganfer\/abfahrt\?label=Stable)\)\]\(https:\/\/github\.com\/ganfer\/abfahrt\/releases\/latest\)$/m;
  if (!versionLine.test(source) || !badgeLine.test(source)) throw new Error('README stable version or badge missing');
  return source.replace(versionLine, '**Stabile Version: ' + tag + '**').replace(badgeLine, badge);
}

if (require.main === module) {
  const path = 'README.md';
  const source = fs.readFileSync(path, 'utf8');
  fs.writeFileSync(path, updateStableReadme(source, process.env.VERSION));
}

module.exports = { stableBadge, updateStableReadme };
