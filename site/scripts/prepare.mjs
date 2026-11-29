import { readFile, writeFile, readdir, cp, mkdir, rm } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const site = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const root = resolve(site, '..')
const src = resolve(site, 'src')
const github = 'https://github.com/ganfer/abfahrt'
const stablePattern = /^v\d+\.\d+\.\d+$/
const previewPattern = /^v\d+\.\d+\.\d+-(?:beta|rc)\.[1-9]\d*$/

export function rewriteDocs(text) {
  return text.replace(/\]\(\.\.\/README\.md#installation\)/g, '](../installation.md)')
    .replace(/\]\(\.\.\/README\.md\)/g, '](../index.md)')
    .replace(/\]\(README\.md([#)])/g, '](index.md$1')
    .replace(/\]\(\.\.\/\.github\/release\.yml\)/g, '](' + github + '/blob/main/.github/release.yml)')
}

export function installationFromReadme(text) {
  const start = text.indexOf('\n## Installation\n')
  const end = text.indexOf('\n## Nutzung\n', start)
  if (start < 0 || end < 0) throw new Error('README installation section not found')
  return text.slice(start, end).trim()
    .replace(/^## Installation/, '# Installation')
    .replace(/^### /gm, '## ')
    .replace(/<a href="docs\/assets\/install\/[^"]+">(<img src="docs\/assets\/install\/[^"]+"[^>]*>)<\/a>/g, '<button type="button" class="ab-image-button" data-lightbox>$1</button>')
    .replace(/src="docs\/assets\/install\//g, 'src="./docs/assets/install/')
}

export function releaseInfo(readme, releases = [], latest = null) {
  const fallback = readme.match(/^\*\*Stabile Version: (v\d+\.\d+\.\d+)\*\*$/m)?.[1]
  if (!fallback) throw new Error('README Stable version missing')
  const valid = releases.filter(r => !r.draft && typeof r.tag_name === 'string')
  const stable = latest && !latest.draft && !latest.prerelease && stablePattern.test(latest.tag_name) ? latest.tag_name : fallback
  const candidates = valid.filter(r => r.prerelease && previewPattern.test(r.tag_name))
  const core = t => t.slice(1).split('-')[0].split('.').map(Number)
  function compare(a,b) {
    const x=core(a), y=core(b)
    for (let i=0;i<3;i++) if(x[i]!==y[i]) return x[i]-y[i]
    const suffix=t=>t.match(/-(beta|rc)\.(\d+)$/)
    const p=suffix(a), q=suffix(b)
    if(!p||!q) return Number(!p)-Number(!q)
    return Number(p[1]==='rc')-Number(q[1]==='rc') || Number(p[2])-Number(q[2])
  }
  candidates.sort((a,b)=>compare(b.tag_name,a.tag_name))
  const preview = candidates.find(r=>compare(r.tag_name,stable)>0)?.tag_name || null
  return {stable, preview}
}

export async function prepare() {
  const readme = await readFile(resolve(root,'README.md'),'utf8')
  const docs = resolve(src,'docs')
  await rm(docs,{recursive:true,force:true})
  await mkdir(docs,{recursive:true})
  for (const name of await readdir(resolve(root,'docs'))) {
    if (!name.endsWith('.md')) continue
    const contents = await readFile(resolve(root,'docs',name),'utf8')
    await writeFile(resolve(docs,name==='README.md'?'index.md':name),rewriteDocs(contents))
  }
  await cp(resolve(root,'docs/assets'),resolve(docs,'assets'),{recursive:true})
  await writeFile(resolve(src,'installation.md'),installationFromReadme(readme)+'\n\n[Benutzerhandbuch öffnen](docs/USAGE.md)\n')
  // Build-time API responses are optional; never inject arbitrary release bodies into Markdown.
  let releases=[],latest=null
  if (process.env.SITE_RELEASES_FILE) releases=JSON.parse(await readFile(process.env.SITE_RELEASES_FILE,'utf8')).flat()
  if (process.env.SITE_STABLE_FILE) latest=JSON.parse(await readFile(process.env.SITE_STABLE_FILE,'utf8'))
  const info=releaseInfo(readme,releases,latest)
  await writeFile(resolve(src,'release-data.json'),JSON.stringify(info,null,2)+'\n')
  const stableUrl=github+'/releases/tag/'+info.stable
  const asset=name=>github+'/releases/download/'+info.stable+'/'+name
  const rows=[
    ['abfahrt.js','Widget, Vollbild und Fahrtverlauf'],
    ['abfahrt-config.js','Einstellungen und Updates'],
    ['abfahrt-install.js','Bootstrap-Installer'],
    ['abfahrt-'+info.stable+'.zip','Komplettes Installationspaket'],
    ['release-manifest.json','Manifest der verwalteten Skripte'],
    ['SHA256SUMS.txt','Prüfsummen'],
    ['LICENSE','MIT-Lizenz']
  ]
  await writeFile(resolve(src,'downloads.md'),[
    '# Downloads und Releases','',
    '## Stable · '+info.stable,'',
    'Die [Schnellinstallation](installation.md) ist der empfohlene Weg. Die folgenden Dateien stehen für eine manuelle Installation zur Verfügung.','',
    '| Datei | Inhalt |','| --- | --- |',
    ...rows.map(([name,desc])=>'| ['+name+']('+asset(name)+') | '+desc+' |'),'',
    '[Release Notes zu '+info.stable+']('+stableUrl+')','',
    '## Pre-release','',
    info.preview?'Aktuell: ['+info.preview+']('+github+'/releases/tag/'+info.preview+').':'Aktuell ist keine neuere Vorabversion im Website-Stand aufgeführt.',
    '',
    'Vorabversionen können Fehler enthalten. Stable bleibt der Standard. Der Kanal lässt sich in abfahrt-config unter Updates wechseln.','',
    '[Alle Releases und Vorabversionen]('+github+'/releases)','',
    '## Changelog','',
    '[Versionshistorie ansehen](changelog.md) · [Veröffentlichte Release Notes]('+github+'/releases)','',
    'Die Skripte werden unter der MIT-Lizenz veröffentlicht. Die Nutzungsbedingungen der Fahrplandaten bleiben davon unberührt.',''
  ].join('\n'))
  await writeFile(resolve(src,'changelog.md'),await readFile(resolve(root,'CHANGELOG.md'),'utf8'))
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) await prepare()
