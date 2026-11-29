const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const managed = ['abfahrt.js', 'abfahrt-config.js'];
function version(source) {
  const match = source.match(/const APP_VERSION = ['"]([^'"]+)['"]/);
  return match ? match[1] : null;
}
test('project uses the hard abfahrt identity without legacy application names', () => {
  const rootFiles = fs.readdirSync(root);
  assert.equal(rootFiles.includes('abfahrt.js'), true);
  assert.equal(rootFiles.includes('abfahrt-config.js'), true);
  assert.equal(rootFiles.includes('abfahrt-install.js'), true);
  assert.equal(rootFiles.some((name) => /^VagAbfahrten(?:-|\.|$)/.test(name)), false);

  const sources = [
    read('abfahrt.js'),
    read('abfahrt-config.js'),
    read('abfahrt-install.js'),
    read('README.md'),
  ].join('\n');
  assert.doesNotMatch(sources, /VagAbfahrten|ganfer\/vag-widget|\bVAG_[A-Z_]+/);
  assert.match(sources, /ganfer\/abfahrt/);
  assert.match(sources, /ABFAHRT_TRIAS_REQUESTOR_REF/);
});

test('all managed scripts use the same semantic version', () => {
  const versions = managed.map((file) => [file, version(read(file))]);
  for (const pair of versions) {
    assert.ok(pair[1], pair[0] + ' must define APP_VERSION');
    assert.match(pair[1], /^\d+\.\d+\.\d+(?:-(?:beta|rc)\.[1-9]\d*)?$/, pair[0] + ' must use x.y.z versioning');
  }
  assert.equal(new Set(versions.map((pair) => pair[1])).size, 1);
});
test('bootstrap installer is versionsless and Stable-first', () => {
  const installer = read('abfahrt-install.js');
  assert.doesNotMatch(installer, /^const APP_VERSION\s*=/m);
  assert.match(installer, /releases\/latest/);
  assert.match(installer, /abfahrt-config\.js/);
  assert.match(installer, /ABFAHRT_PENDING_INSTALL_REF/);
  assert.match(installer, /aktuellen abfahrt-Produktlinie/);
  assert.doesNotMatch(installer, /Compatibility bridge|kompatiblen Bootstrap-Fallback/);
});

test('README quick installer stays copy-pasteable in Scriptable', () => {
  const installer = read('abfahrt-install.js');
  const readme = read('README.md');
  const oneLine = 'await eval(await new Request("https://raw.githubusercontent.com/ganfer/abfahrt/main/abfahrt-install.js").loadString())';

  assert.match(installer, /\(async \(\) => \{/);
  assert.doesNotMatch(installer, /^await main\(\);$/m);
  assert.ok(readme.includes(oneLine));
  for (const file of [
    'docs/assets/install/scriptable-01-new-script.svg',
    'docs/assets/install/scriptable-02-paste.svg',
    'docs/assets/install/scriptable-03-run.svg',
    'docs/assets/install/scriptable-04-finished.svg',
  ]) {
    assert.equal(fs.existsSync(path.join(root, file)), true, file + ' must exist');
    assert.ok(readme.includes(file), file + ' must be referenced by README');
  }
});

test('offline diagnostics distinguish local sync from source data time', () => {
  const config = read('abfahrt-config.js');
  assert.match(config, /localSyncedAt/);
  assert.match(config, /Offline lokal synchronisiert/);
  assert.match(config, /GTFS-Datenstand/);
});

test('offline config defines the GTFS stop reference normalizer', () => {
  const config = read('abfahrt-config.js');
  assert.ok(config.includes('function canonicalGtfsStopRef(ref) {'));
});

test('config owns the managed installation lifecycle', () => {
  const config = read('abfahrt-config.js');
  assert.match(config, /const MANAGED_FILES = \[/);
  assert.match(config, /const MANAGED_KEYCHAIN_KEYS = \[/);
  assert.match(config, /const INSTALLER_FILE_NAMES = \[/);
  assert.match(config, /abfahrt\.js/);
  assert.match(config, /abfahrt-config\.js/);
  assert.match(config, /downloadManagedFiles/);
  assert.match(config, /release-manifest\.json/);
  assert.match(config, /sha256Hex/);
  assert.match(config, /file\.markers\.every/);
});

test('obsolete helper and legacy installer are not part of the repository architecture', () => {
  assert.equal(fs.existsSync(path.join(root, 'abfahrt-refresh.js')), false);
  assert.equal(fs.existsSync(path.join(root, 'abfahrt-init.js')), false);
  assert.equal(fs.existsSync(path.join(root, 'abfahrt-install.js')), true);
});

test('README-Entwicklungsversion entspricht den Scripts', () => {
  const runtimeVersion = version(read('abfahrt.js'));
  const escaped = runtimeVersion.split('.').join('\\.');
  assert.match(read('README.md'), new RegExp('Entwicklungsversion: v' + escaped));
});

test('GTFS workflow rebuilds when the builder changes in a push', () => {
  const workflow = read('.github/workflows/gtfs-data.yml');
  assert.match(workflow, /BEFORE: \$\{\{ github\.event\.before \}\}/);
  assert.match(workflow, /BUILDER_CHANGED=false/);
  assert.match(workflow, /git diff --quiet "\$BEFORE" "\$GITHUB_SHA" -- scripts\/build-gtfs\.py/);
  assert.match(workflow, /builderChanged=\$BUILDER_CHANGED/);
});

test('release workflow creates and safely merges checksummed Stable metadata through a PR', () => {
  const workflow = read('.github/workflows/release.yml');
  assert.match(workflow, /release-manifest\.json/);
  assert.match(workflow, /createHash\('sha256'\)/);
  assert.match(workflow, /git rev-parse HEAD/);
  assert.match(workflow, /--target "\$TARGET"/);
  assert.match(workflow, /RELEASE_BRANCH="release\/v\$VERSION"/);
  assert.match(workflow, /gh pr create/);

  const metadataPrStep = workflow.split('- name: Open and merge Stable metadata pull request')[1];
  assert.ok(metadataPrStep, 'Stable metadata PR merge step must exist');
  assert.doesNotMatch(metadataPrStep, /if: steps\.existing\.outputs\.exists == 'false'/);
  assert.match(metadataPrStep, /git ls-remote --exit-code --heads origin "\$RELEASE_BRANCH"/);
  assert.match(metadataPrStep, /origin\/main\.\.\.origin\/\$RELEASE_BRANCH/);
  assert.match(metadataPrStep, /\.baseRefName == "main"/);
  assert.match(metadataPrStep, /README\.md release-manifest\.json/);
  assert.match(metadataPrStep, /gh pr merge "\$PR_NUMBER"/);
  assert.match(metadataPrStep, /--match-head-commit "\$HEAD_SHA"/);
  assert.doesNotMatch(metadataPrStep, /--admin/);
  assert.doesNotMatch(workflow, /git push origin HEAD:main/);
  assert.doesNotMatch(workflow, /--target "\$GITHUB_SHA"/);

  assert.equal(
    fs.existsSync(path.join(root, '.github/workflows/release-metadata-merge.yml')),
    false,
    'Stable metadata must not depend on CI of a GITHUB_TOKEN-created PR',
  );
});

test('preview workflow updates protected main through a pull request', () => {
  const workflow = read('.github/workflows/widget-screenshot.yml');
  assert.match(workflow, /BRANCH="automation\/readme-previews"/);
  assert.match(workflow, /gh pr create/);
  assert.doesNotMatch(workflow, /^\s*git push\s*$/m);
});

test('README and screenshot workflow keep the preview gallery contract', () => {
  const readme = read('README.md');
  const workflow = read('.github/workflows/widget-screenshot.yml');
  const renderer = read('scripts/render-widget-preview.mjs');

  for (const file of [
    'docs/assets/widget-preview-small.png',
    'docs/assets/widget-preview-large.png',
    'docs/assets/fullscreen-preview-platform.png',
    'docs/assets/trip-normal-preview.png',
  ]) {
    assert.ok(readme.includes(file), file + ' must be referenced by README');
    assert.ok(workflow.includes(file), file + ' must be generated by the preview workflow');
    assert.ok(
      readme.includes('<img src="https://raw.githubusercontent.com/ganfer/abfahrt/main/' + file + '?v=20261027"'),
      file + ' must load as a direct PNG image independently of relative-path rewriting',
    );
  }

  assert.match(readme, /Widget klein/);
  assert.match(readme, /Widget groß/);
  assert.match(readme, /Fullscreen · nach Gleis sortiert/);
  assert.match(readme, /<sub>Fahrtverlauf<\/sub>/);
  assert.match(readme, /<a href="docs\/assets\/widget-preview-small\.png">/);
  assert.match(readme, /<a href="docs\/assets\/widget-preview-large\.png">/);
  assert.match(readme, /<a href="docs\/assets\/fullscreen-preview-platform\.png">/);
  assert.match(readme, /<a href="docs\/assets\/trip-normal-preview\.png">/);

  assert.match(workflow, /pull_request:/);
  assert.match(workflow, /push:/);
  assert.match(workflow, /browser-actions\/setup-chrome@[a-f0-9]{40}/);
  assert.match(workflow, /--variant widget-small/);
  assert.match(workflow, /--variant widget-large/);
  assert.match(workflow, /--variant fullscreen-platform/);
  assert.match(workflow, /--variant trip-normal/);
  assert.match(workflow, /git status --porcelain/);
  assert.match(workflow, /git rm docs\/assets\/widget-preview\.png/);

  const triggerSection = workflow.split('\npermissions:')[0];
  assert.doesNotMatch(triggerSection, /docs\/assets\/widget-preview-small\.png/, 'generated previews must not retrigger their own workflow');
  assert.doesNotMatch(triggerSection, /docs\/assets\/widget-preview-large\.png/, 'generated previews must not retrigger their own workflow');
  assert.doesNotMatch(triggerSection, /docs\/assets\/fullscreen-preview-platform\.png/, 'generated previews must not retrigger their own workflow');
  assert.doesNotMatch(triggerSection, /docs\/assets\/trip-normal-preview\.png/, 'generated previews must not retrigger their own workflow');

  assert.match(renderer, /extractObject\('DEFAULT_WIDGET_CONFIG'\)/);
  assert.match(renderer, /extractObject\('DEFAULT_FULLSCREEN_CONFIG'\)/);
  assert.match(renderer, /renderWidget\('small'\)/);
  assert.match(renderer, /renderWidget\('large'\)/);
  assert.match(renderer, /renderFullscreenPlatform\(\)/);
  assert.match(renderer, /renderTripProgress\(\)/);
  assert.match(renderer, /renderTripProgressHTML/);
  assert.match(renderer, /fullscreenGroupLabel/);
  assert.match(renderer, /Gleis \$\{platform\}/);
  assert.match(renderer, /Ohne Gleisangabe/);
  assert.match(renderer, /departure-row\$\{index === 0 \? ' featured' : ''\}/);
  assert.match(renderer, /departure: '12:45'/);
  assert.doesNotMatch(renderer, /departure: '12:45 ·'/);
});


test('Stable releases publish standalone Scriptable source assets and the manifest', () => {
  const workflow = read('.github/workflows/release.yml');
  const createStep = workflow.split('- name: Create tag and GitHub Release')[1]
    .split('- name: Open and merge Stable metadata pull request')[0];
  assert.match(createStep, /gh release create "\$TAG"/);
  assert.match(createStep, /dist\/abfahrt\.js dist\/abfahrt-config\.js dist\/abfahrt-install\.js dist\/release-manifest\.json/);
  assert.match(createStep, /--target "\$TARGET"/);
});


test('Stable publication is main-only, tested, staged and checksum verified before publishing', () => {
  const workflow = read('.github/workflows/release.yml');
  assert.ok(workflow.includes('refs/heads/main'));
  const validate = workflow.indexOf('node --test test/*.test.js');
  const draft = workflow.indexOf('--notes-file release-notes.md --draft');
  const verified = workflow.indexOf('sha256sum -c SHA256SUMS.txt', draft);
  const publish = workflow.indexOf('--draft=false --latest');
  assert.ok(validate >= 0 && validate < draft && draft < verified && verified < publish);
  assert.match(workflow, /zip -X -q/);
  assert.match(workflow, /gh release download/);
  assert.doesNotMatch(workflow, /git push --force/);
});

test('all workflow actions are pinned to exact commits', () => {
  for (const name of fs.readdirSync(path.join(root, '.github/workflows')).filter(name => name.endsWith('.yml'))) {
    for (const line of read('.github/workflows/' + name).split('\n')) {
      if (/uses:\s+[^.\s][^\s]*@/.test(line)) assert.match(line, /@[a-f0-9]{40}(?:\s|$)/, name + ': ' + line);
    }
  }
});


test('release workflow generates native categorized release notes before staging', () => {
  const workflow = read('.github/workflows/release.yml');
  assert.match(workflow, /node scripts\/generate-release-notes\.js/);
  assert.ok(workflow.indexOf('node scripts/generate-release-notes.js') < workflow.indexOf('--notes-file release-notes.md --draft'));
  assert.match(read('.github/release.yml'), /release:skip/);
  assert.match(read('.github/release.yml'), /"\*"/);
});


test('Release Please prepares versions but does not publish; CI only verifies', () => {
  const workflow = read('.github/workflows/release-please.yml');
  const config = JSON.parse(read('release-please-config.json'));
  assert.equal(config['skip-github-release'], true);
  assert.match(workflow, /skip-github-release: true/);
  assert.match(workflow, /git merge-base --is-ancestor/);
  assert.match(workflow, /autorelease: pending/);
  assert.doesNotMatch(read('.github/workflows/ci.yml'), /git push|Auto-bump/);
});

test('pre-release packaging stamps matching versions without changing the Stable README or Release Please manifest', () => {
  const os = require('node:os');
  const {execFileSync} = require('node:child_process');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(),'abfahrt-preview-'));
  try {
    const core = read('version.txt').trim().split('-')[0];
    const preview = core + '-beta.10';
    for (const name of ['abfahrt.js','abfahrt-config.js','README.md','version.txt','.release-please-manifest.json']) {
      const original = read(name);
      const source = name === 'version.txt' ? core + '\n' : original.replace(new RegExp("(const APP_VERSION = '|Entwicklungsversion: v)"+core.replaceAll('.','\\.')+"-(?:beta|rc)\\.[1-9]\\d*",'g'), '$1'+core);
      fs.writeFileSync(path.join(tmp,name),source);
    }
    const before = fs.readFileSync(path.join(tmp,'README.md'),'utf8').match(/^\*\*Stabile Version:.*$/m)[0];
    const manifest = fs.readFileSync(path.join(tmp,'.release-please-manifest.json'),'utf8');
    execFileSync(process.execPath,[path.join(root,'scripts/stamp-prerelease.js')],{cwd:tmp,env:{...process.env,VERSION:preview}});
    execFileSync(process.execPath,[path.join(root,'scripts/check-version-bump.js')],{cwd:tmp});
    assert.equal(fs.readFileSync(path.join(tmp,'version.txt'),'utf8').trim(),preview);
    assert.equal(fs.readFileSync(path.join(tmp,'README.md'),'utf8').match(/^\*\*Stabile Version:.*$/m)[0],before);
    assert.equal(fs.readFileSync(path.join(tmp,'.release-please-manifest.json'),'utf8'),manifest);
    const workflow = read('.github/workflows/release.yml');
    assert.match(workflow, /--draft=false --prerelease --latest=false/);
    assert.match(workflow, /Open and merge Stable metadata pull request\n\s+if: steps.version.outputs.prerelease == 'false'/);
  } finally { fs.rmSync(tmp,{recursive:true,force:true}); }
});


test('main pushes can publish only planned pre-releases, Stable requires manual dispatch', () => {
  const workflow = read('.github/workflows/release.yml');
  assert.match(workflow, /push:\n\s+branches: \[main\]/);
  assert.match(workflow, /if \[ "\$GITHUB_EVENT_NAME" = "push" \]; then[\s\S]*?node scripts\/plan-prerelease\.js[\s\S]*?publish=false/);
  assert.match(workflow, /Open and merge Stable metadata pull request\n\s+if: .*github.event_name == 'workflow_dispatch'/);
  assert.match(workflow, /group: release-main/);
  assert.match(workflow, /cancel-in-progress: false/);
});


test('Stable badge matches the published version in README, not the development version', () => {
  const {stableBadge} = require('../scripts/update-stable-readme.js');
  const readme = read('README.md');
  const stable = readme.match(/^\*\*Stabile Version: (v\d+\.\d+\.\d+)\*\*$/m)?.[1];
  assert.ok(stable);
  assert.ok(readme.includes(stableBadge(stable)));
});

test('Stable README update changes the version and cache-independent badge together', () => {
  const {stableBadge,updateStableReadme} = require('../scripts/update-stable-readme.js');
  const source = stableBadge('v2.1.0') + '\n**Entwicklungsversion: v2.3.0**\n**Stabile Version: v2.1.0**\n';
  const next = updateStableReadme(source,'2.2.0');
  assert.ok(next.includes(stableBadge('v2.2.0')));
  assert.ok(next.includes('**Stabile Version: v2.2.0**'));
  assert.ok(next.includes('**Entwicklungsversion: v2.3.0**'));
  assert.equal(updateStableReadme(next,'2.2.0'),next);
  assert.throws(()=>updateStableReadme(source,'2.3.0-beta.1'),/stable tag/);
  assert.throws(()=>updateStableReadme('missing','2.2.0'),/missing/);
  const old = source.replace(stableBadge('v2.1.0'),'[![Stable Release](https://img.shields.io/github/v/release/ganfer/abfahrt?label=Stable)](https://github.com/ganfer/abfahrt/releases/latest)');
  assert.equal(updateStableReadme(old,'2.2.0'),next);
  const workflow = read('.github/workflows/release.yml');
  assert.match(workflow, /Stabile Version im README aktualisieren\n\s+if: .*prerelease == 'false'[\s\S]*?node scripts\/update-stable-readme.js/);
});
