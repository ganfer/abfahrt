const test = require('node:test');
const assert = require('node:assert/strict');
const {classify,pullNumbers,generate} = require('../scripts/generate-release-notes.js');
test('conventional PR titles map to release categories, explicit labels take precedence', () => {
  for (const [title,labels,expected] of [
    ['feat(scriptable): neue Funktion', [], 'release:feature'],
    ['fix: GPS', [], 'release:fix'],
    ['feat(api)!: breaking', [], 'release:breaking'],
    ['security(release): harden', [], 'release:security'],
    ['perf: faster', [], 'release:performance'],
    ['docs: README', [], 'release:docs'],
    ['build(deps): bump', ['dependencies'], 'release:dependencies'],
    ['chore: prepare release', [], 'release:maintenance'],
    ['docs: sync Stable v2.0.20 metadata', [], 'release:skip'],
    ['docs: refresh README previews', [], 'release:skip'],
    ['fix: GPS', ['release:security'], null],
    ['unclassified title', [], null],
  ]) assert.equal(classify(title,labels),expected,title);
});
test('only exact repo PR links are extracted and deduplicated', () => {
  assert.deepEqual(pullNumbers('https://github.com/ganfer/abfahrt/pull/12\nhttps://github.com/other/repo/pull/99\nhttps://github.com/ganfer/abfahrt/pull/12','ganfer/abfahrt'),['12']);
});
test('native notes are regenerated after labeling only merged PRs in range', () => {
  const calls = [];
  let count = 0;
  const gh = args => {
    calls.push(args);
    const route = args.find(a => a.startsWith('repos/'));
    if (route.endsWith('/generate-notes')) return JSON.stringify({body:++count === 1 ? 'https://github.com/ganfer/abfahrt/pull/12\nhttps://github.com/ganfer/abfahrt/pull/13' : '## Fehlerbehebungen\n* GPS'});
    if (route.includes('/labels?')) return '';
    if (route.endsWith('/pulls/12')) return JSON.stringify({title:'fix: GPS',merged_at:'2026-11-29',labels:[]});
    if (route.endsWith('/pulls/13')) return JSON.stringify({title:'feat: unmerged',merged_at:null,labels:[]});
    return '{}';
  };
  assert.equal(generate({repo:'ganfer/abfahrt',tag:'v2.1.0',target:'a'.repeat(40),previous:'v2.0.20',gh}),'## Fehlerbehebungen\n* GPS');
  assert.equal(count,2);
  assert.ok(calls.some(a=>a.includes('previous_tag_name=v2.0.20')));
  assert.ok(calls.some(a=>a.includes('labels[]=release:fix')));
  assert.ok(!calls.some(a=>a.includes('labels[]=release:feature')));
});
