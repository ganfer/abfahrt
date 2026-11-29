// Classify only PRs GitHub itself includes in the requested release range.
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');

const categories = {
  "release:breaking": {
    "title": "⚠️ Inkompatible Änderungen",
    "color": "b60205"
  },
  "release:security": {
    "title": "🔒 Sicherheit",
    "color": "d93f0b"
  },
  "release:feature": {
    "title": "✨ Neue Funktionen",
    "color": "0e8a16"
  },
  "release:fix": {
    "title": "🐛 Fehlerbehebungen",
    "color": "d73a4a"
  },
  "release:performance": {
    "title": "⚡ Performance",
    "color": "1d76db"
  },
  "release:docs": {
    "title": "📚 Dokumentation",
    "color": "0075ca"
  },
  "release:dependencies": {
    "title": "📦 Abhängigkeiten",
    "color": "0366d6"
  },
  "release:maintenance": {
    "title": "🛠 Wartung und Infrastruktur",
    "color": "6e7781"
  },
  "release:skip": {
    "title": "Interne generierte Metadaten",
    "color": "ededed"
  }
};

function classify(title, labels = []) {
  if (labels.some(label => Object.hasOwn(categories, label))) return null;
  const t = String(title).trim();
  if (/^docs:\s*(?:sync Stable v\d+\.\d+\.\d+ metadata|refresh README previews)\s*$/i.test(t)) return 'release:skip';
  if (/^[a-z]+(?:\([^)]*\))?!:/i.test(t) || labels.includes('breaking-change')) return 'release:breaking';
  if (/^security(?:\([^)]*\))?:/i.test(t) || labels.includes('security')) return 'release:security';
  if (labels.includes('dependencies') || /^(?:build|chore|fix)\(deps(?:-dev)?\):/i.test(t)) return 'release:dependencies';
  if (/^feat(?:\([^)]*\))?:/i.test(t) || labels.includes('enhancement')) return 'release:feature';
  if (/^fix(?:\([^)]*\))?:/i.test(t) || labels.includes('bug')) return 'release:fix';
  if (/^perf(?:\([^)]*\))?:/i.test(t)) return 'release:performance';
  if (/^docs(?:\([^)]*\))?:/i.test(t) || labels.includes('documentation')) return 'release:docs';
  if (/^(?:chore|build|ci|refactor|test|style|release)(?:\([^)]*\))?:/i.test(t)) return 'release:maintenance';
  return null;
}

function pullNumbers(body, repo) {
  const prefix = 'https://github.com/' + repo + '/pull/';
  return [...new Set(String(body).split(prefix).slice(1).map(part => part.match(/^\d+(?![\d/])/ )?.[0]).filter(Boolean))];
}

function generate({repo, tag, target, previous, gh}) {
  const endpoint = 'repos/' + repo;
  const args = ['api','--method','POST',endpoint+'/releases/generate-notes',
    '-f','tag_name='+tag,'-f','target_commitish='+target,
    '-f','configuration_file_path=.github/release.yml'];
  if (previous) args.push('-f','previous_tag_name='+previous);
  const initial = JSON.parse(gh(args)).body;
  if (typeof initial !== 'string') throw new Error('Missing generated release notes');
  const numbers = pullNumbers(initial, repo);
  const existing = new Set(gh(['api','--paginate',endpoint+'/labels?per_page=100','--jq','.[].name']).trim().split('\n'));
  for (const number of numbers) {
    const pr = JSON.parse(gh(['api',endpoint+'/pulls/'+number]));
    if (!pr.merged_at) continue;
    const label = classify(pr.title, (pr.labels || []).map(item => item.name));
    if (!label) continue;
    if (!existing.has(label)) {
      const info = categories[label];
      gh(['api','--method','POST',endpoint+'/labels','-f','name='+label,'-f','color='+info.color,'-f','description='+info.title]);
      existing.add(label);
    }
    gh(['api','--method','POST',endpoint+'/issues/'+number+'/labels','-f','labels[]='+label]);
  }
  const final = JSON.parse(gh(args)).body;
  if (typeof final !== 'string' || !final.trim()) throw new Error('Empty generated release notes');
  return final;
}

if (require.main === module) {
  const {GITHUB_REPOSITORY:repo,TAG:tag,TARGET:target} = process.env;
  if (!repo || !/^v\d+\.\d+\.\d+(?:-(?:beta|rc)\.[1-9]\d*)?$/.test(tag || '') || !/^[a-f0-9]{40}$/i.test(target || '')) {
    throw new Error('Invalid release context');
  }
  const gh = args => execFileSync('gh', args, {encoding:'utf8', maxBuffer:16*1024*1024});
  const previous = gh(['release','list','--repo',repo,'--limit','100','--json','tagName,isLatest','--jq','.[] | select(.isLatest) | .tagName']).trim();
  const body = generate({repo,tag,target,previous,gh});
  fs.writeFileSync('release-notes.md', body + '\n');
}
module.exports = {classify,pullNumbers,generate};
