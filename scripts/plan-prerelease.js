// Plan only a new, unpublished beta/RC of the prepared core version.
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');

const validCore = /^\d+\.\d+\.\d+$/;
function compareCore(a,b) {
  const x = a.split('.').map(Number), y = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i];
  return 0;
}
function parseTag(tag, core) {
  const prefix = 'v' + core + '-';
  if (!tag.startsWith(prefix)) return null;
  const m = /^(beta|rc)\.([1-9]\d*)$/.exec(tag.slice(prefix.length));
  if (!m || !Number.isSafeInteger(Number(m[2]))) return null;
  return {tag, kind:m[1], number:Number(m[2])};
}
function plan({core, stable, releases, reserved, changed}) {
  if (!validCore.test(core) || !validCore.test(stable)) throw new Error('Invalid core/Stable version');
  if (compareCore(core,stable) < 0) throw new Error('Prepared version is older than Stable');
  if (core === stable) return '';
  const forCore = releases.map(r => ({release:r, version:parseTag(r.tag_name,core)})).filter(x=>x.version);
  if (forCore.some(x=>x.release.draft)) throw new Error('An incomplete pre-release draft exists; inspect it before retrying.');
  const published = forCore.filter(x=>x.release.prerelease && !x.release.draft).map(x=>x.version);
  published.sort((a,b)=>(Number(b.kind==='rc')-Number(a.kind==='rc')) || b.number-a.number);
  if (published.length && !changed(published[0].tag)) return '';
  const all = [...reserved.map(t=>parseTag(t,core)).filter(Boolean), ...forCore.map(x=>x.version)];
  const kind = all.some(x=>x.kind==='rc') ? 'rc' : 'beta';
  const number = Math.max(0,...all.filter(x=>x.kind===kind).map(x=>x.number))+1;
  if (!Number.isSafeInteger(number)) throw new Error('Pre-release sequence exhausted');
  return kind+'.'+number;
}
function main() {
  const repo = process.env.GITHUB_REPOSITORY;
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo || '')) throw new Error('Invalid repository');
  const core = fs.readFileSync('version.txt','utf8').trim();
  const gh = args=>execFileSync('gh',args,{encoding:'utf8',maxBuffer:16*1024*1024});
  const git = args=>execFileSync('git',args,{encoding:'utf8'});
  const stableTag = gh(['api','repos/'+repo+'/releases/latest','--jq','.tag_name']).trim();
  if (!/^v\d+\.\d+\.\d+$/.test(stableTag)) throw new Error('Invalid latest Stable tag');
  const stable=stableTag.slice(1);
  if (core===stable) return;
  const releases = JSON.parse(gh(['api','--paginate','--slurp','repos/'+repo+'/releases?per_page=100'])).flat();
  const refs = git(['ls-remote','--refs','origin','refs/tags/v'+core+'-*','refs/heads/release/v'+core+'-*']);
  const reserved=refs.trim().split('\n').filter(Boolean).map(line=>line.split('\t')[1].split('/').pop());
  const suffix=plan({core,stable,releases,reserved,changed:tag=>{
    // Every pre-release has a stamping commit whose parent is the original main snapshot.
    const ref='refs/tags/'+tag;
    git(['fetch','--no-tags','origin',ref+':'+ref]);
    const parent=git(['rev-parse',ref+'^']).trim();
    git(['merge-base','--is-ancestor',parent,'HEAD']);
    return Boolean(git(['diff','--name-only',parent,'HEAD','--','abfahrt.js','abfahrt-config.js','abfahrt-install.js','version.txt']).trim());
  }});
  if (suffix) process.stdout.write(suffix+'\n');
}
if (require.main===module) main();
module.exports={plan};
