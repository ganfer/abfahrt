const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const assert = require('node:assert/strict');

const source = fs.readFileSync(path.join(__dirname, '..', 'abfahrt-config.js'), 'utf8');

function extractFunction(name) {
  const marker = 'function ' + name + '(';
  const start = source.indexOf(marker);
  assert.notEqual(start, -1, name + ' must exist');
  const bodyStart = source.indexOf('{', start);
  let depth = 0;
  for (let i = bodyStart; i < source.length; i++) {
    if (source[i] === '{') depth++;
    if (source[i] === '}') {
      depth--;
      if (depth === 0) return source.slice(start, i + 1);
    }
  }
  throw new Error('Could not extract ' + name);
}

const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(
  extractFunction('compareVersions') +
  '\n' + extractFunction('versionFromSource') +
  '\n' + extractFunction('sha256Hex') +
  '\n' + extractFunction('normalizeUpdateChannel') +
  '\n' + extractFunction('selectRelease') +
  '\nglobalThis.__test = { compareVersions, versionFromSource, sha256Hex, normalizeUpdateChannel, selectRelease };',
  sandbox,
);
const T = sandbox.__test;

test('semantic version comparison handles newer, older and equivalent versions', () => {
  assert.ok(T.compareVersions('1.0.14', '1.0.13') > 0);
  assert.ok(T.compareVersions('1.1.0', '1.0.99') > 0);
  assert.ok(T.compareVersions('2.0.0', '10.0.0') < 0);
  assert.equal(T.compareVersions('1.0.13', '1.0.13'), 0);
  assert.equal(T.compareVersions('1.0', '1.0.0'), 0);
});

test('version extraction reads managed script versions and rejects unrelated source', () => {
  assert.equal(T.versionFromSource("const APP_VERSION = '1.2.3';"), '1.2.3');
  assert.equal(T.versionFromSource('const OTHER = 1;'), null);
});

test('release checksum helper produces standard SHA-256', () => {
  assert.equal(
    T.sha256Hex('abc'),
    'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
  );
});

test('legacy Development channel migrates to pre-release', () => {
  assert.equal(T.normalizeUpdateChannel('development'), 'prerelease');
  assert.equal(T.normalizeUpdateChannel('stable'), 'stable');
  assert.equal(T.normalizeUpdateChannel('unknown'), 'stable');
  assert.match(source, /Keychain\.remove\(DEVELOPMENT_REF_KEY\)/);
});

test('updater requires version, manifest validation and complete managed installation', () => {
  assert.match(source, /managedInstallMatches\(remoteVersion\)/);
  assert.match(source, /downloadReleaseManifest\(source\.tag, remoteVersion\)/);
  assert.match(source, /downloadManagedFiles\(source\.tag, remoteVersion, manifest\)/);
  assert.match(source, /SHA-256-Prüfung/);
});
test('SemVer sorts beta, rc and Stable correctly', () => {
  assert.ok(T.compareVersions('2.2.0-beta.10','2.2.0-beta.2') > 0);
  assert.ok(T.compareVersions('2.2.0-rc.1','2.2.0-beta.10') > 0);
  assert.ok(T.compareVersions('2.2.0','2.2.0-rc.1') > 0);
  assert.ok(T.compareVersions('2.3.0-beta.1','2.2.0') > 0);
});
test('Stable ignores prereleases and drafts; preview chooses highest eligible SemVer', () => {
  const releases = [
    {tag_name:'v2.2.0-beta.10',prerelease:true},
    {tag_name:'v2.2.0-beta.2',prerelease:true},
    {tag_name:'v2.1.0',prerelease:false},
    {tag_name:'v9.0.0',draft:true},
    {tag_name:'v3.0.0-rc.1',prerelease:false},
  ];
  assert.equal(T.selectRelease(releases,'stable').version,'2.1.0');
  assert.equal(T.selectRelease(releases,'prerelease').version,'2.2.0-beta.10');
  releases.push({tag_name:'v2.2.0',prerelease:false});
  assert.equal(T.selectRelease(releases,'prerelease').version,'2.2.0');
});

test('successful update relaunches Config so newly written code becomes active', () => {
  assert.match(source, /function relaunchConfig\(\)/);
  assert.match(source, /scriptable:\/\/\/run\?scriptName=/);
  assert.match(source, /relaunchConfig\(\);/);
});

test('Config saves silently because settings are auto-saved', () => {
  assert.match(source, /async function save\(cfg\) \{/);
  assert.doesNotMatch(source, /notice\('Gespeichert'/);
  assert.doesNotMatch(source, /save\(cfg, false\)/);
  assert.match(source, /if \(choice === 1\) \{\s*await save\(cfg\);\s*await updateScripts\(cfg\);/);
});


test('Recovery uses only the verified Stable release', () => {
  assert.match(source, /async function recoverFromStable\(\)/);
  assert.match(source, /const source = await latestRelease\('stable'\)/);
  assert.match(source, /downloadManagedFiles\(source\.tag, source\.version, manifest\)/);
  assert.match(source, /Recovery · Installation reparieren/);
  assert.match(source, /Recovery abgeschlossen[\s\S]*relaunchConfig\(\);/);
});

test('pending bootstrap installation is completed by Config', () => {
  assert.match(source, /async function completePendingInstall\(\)/);
  assert.match(source, /PENDING_INSTALL_REF_KEY/);
  assert.match(source, /removeInstallerFiles\(\)/);
  assert.match(source, /clearPendingInstallState\(\)/);
});

test('obsolete Config leftovers stay removed', () => {
  assert.doesNotMatch(source, /function summary\(cfg\)/);
  assert.doesNotMatch(source, /const downloadedVersions =/);
  assert.match(source, /auf die Standardwerte zurückgesetzt/);
});


test('bootstrap checks the downloaded config against the manifest before writing or running it', async () => {
  const installer = fs.readFileSync(path.join(__dirname, '..', 'abfahrt-install.js'), 'utf8');
  const bootstrap = installer.slice(0, installer.lastIndexOf('(async () => {'));
  const crypto = require('node:crypto');
  const good = "const APP_VERSION = '2.1.0'; // ä";
  let manifest = {schemaVersion:1,version:'2.1.0',files:[{name:'abfahrt-config.js',sha256:crypto.createHash('sha256').update(good).digest('hex')}]};
  const ctx = {Request: class {async loadString(){this.response={statusCode:200};return JSON.stringify(manifest);}}};
  vm.createContext(ctx);
  vm.runInContext(bootstrap + '\n globalThis.verify = verifyReleasedConfig;', ctx);
  const release = {tag:'v2.1.0',version:'2.1.0'};
  await ctx.verify(release, good);
  await assert.rejects(ctx.verify(release, good + 'tampered'), /SHA-256/);
  manifest.files = [];
  await assert.rejects(ctx.verify(release, good), /SHA-256/);
  manifest.version = '2.0.20';
  await assert.rejects(ctx.verify(release, good), /Release-Manifest/);
  assert.ok(installer.indexOf('await verifyReleasedConfig(release, config)') < installer.indexOf('target.writeString('));
});

test('Stable manifest is mandatory starting with v2.1.0', () => {
  assert.match(source, /status === 404 && !expectedVersion\.includes\('-'\) && compareVersions\(expectedVersion, '2\.1\.0'\) < 0/);
  assert.match(source, /entries\.length !== 1/);
});
