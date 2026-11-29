import test from 'node:test'
import assert from 'node:assert/strict'
import { rewriteDocs, installationFromReadme, releaseInfo } from './prepare.mjs'
import { editSourcePath } from './edit-source.mjs'
import { deploymentFingerprint } from './deployment-fingerprint.mjs'
import { readFileSync } from 'node:fs'
test('documentation links stay within the website',()=>{
  assert.equal(rewriteDocs('[Install](../README.md#installation) [Docs](README.md) [Home](../README.md)'), '[Install](../installation.md) [Docs](index.md) [Home](../index.md)')
})
test('installation is taken from the canonical README',()=>{
  assert.match(installationFromReadme('# abfahrt\n\n## Installation\n\n### Voraussetzungen\n\nTest\n\n## Nutzung\n'),/^# Installation\n\n## Voraussetzungen/)
})
test('stable version is independent from preview and draft versions',()=>{
  const readme='**Stabile Version: v2.2.0**'
  const result=releaseInfo(readme,[{tag_name:'v2.3.0-beta.2',prerelease:true},{tag_name:'v2.3.0-beta.10',prerelease:true},{tag_name:'v9.0.0-beta.1',prerelease:true,draft:true},{tag_name:'v2.2.0-rc.9',prerelease:true}])
  assert.deepEqual(result,{stable:'v2.2.0',preview:'v2.3.0-beta.10'})
})

test('installation illustrations are accessible lightbox buttons instead of image file links',()=>{
  const source = '# abfahrt\n\n## Installation\n\n<a href="docs/assets/install/step.svg"><img src="docs/assets/install/step.svg" alt="Schritt 1" width="160"></a>\n\n## Nutzung\n'
  const html = installationFromReadme(source)
  assert.match(html, /<button type="button" class="ab-image-button" data-lightbox><img src="\.\/docs\/assets\/install\/step\.svg" alt="Schritt 1" width="160"><\/button>/)
  assert.doesNotMatch(html, /<a href="docs\/assets\/install/)
})

test('website publication fingerprint changes only with website sources or displayed release versions',()=>{
  const info = {stable:'v2.2.0',preview:'v2.2.1-beta.1'}
  const previous = deploymentFingerprint('tree-a',info)
  assert.match(previous,/^[a-f0-9]{64}$/)
  assert.equal(deploymentFingerprint('tree-a',{...info,other:'ignored'}),previous)
  assert.notEqual(deploymentFingerprint('tree-b',info),previous)
  assert.notEqual(deploymentFingerprint('tree-a',{...info,preview:'v2.2.1-beta.2'}),previous)
  assert.notEqual(deploymentFingerprint('tree-a',{stable:'v2.2.1',preview:null}),previous)
})
test('website has one automatic main deployment trigger and does not cancel running main deployments',()=>{
  const workflow=readFileSync(new URL('../../.github/workflows/website.yml',import.meta.url),'utf8')
  const triggers=workflow.split('\npermissions:')[0]
  assert.doesNotMatch(triggers,/^\s{2}push:/m)
  assert.match(triggers,/workflows: \[Release\]/)
  assert.doesNotMatch(triggers,/workflows:.*Preview screenshots/)
  assert.ok(workflow.includes("cancel-in-progress: ${{ github.event_name == 'pull_request' }}".replace('\\$','$')))
  assert.match(workflow,/deployment-state\.txt/)
  assert.match(workflow,/needs\.build\.outputs\.publish == 'true'/)
})


test('edit links point to canonical files rather than generated website content',()=>{
  assert.equal(editSourcePath('docs/index.md'),'docs/README.md')
  assert.equal(editSourcePath('src/docs/USAGE.md'),'docs/USAGE.md')
  assert.equal(editSourcePath('installation.md'),'README.md')
  assert.equal(editSourcePath('changelog.md'),'CHANGELOG.md')
  assert.equal(editSourcePath('downloads.md'),'site/scripts/prepare.mjs')
})


test('product homepage retains installation, documentation and release links and image lightbox',()=>{
  const home = readFileSync(new URL('../.vitepress/theme/HomePage.vue',import.meta.url),'utf8')
  assert.match(home, /withBase\('\/installation\.html'\)/)
  assert.match(home, /withBase\('\/docs\/'\)/)
  assert.match(home, /data\.stable/)
  assert.match(home, /v-if="data\.preview"/)
  assert.match(home, /:href="widgetLarge" data-lightbox/)
  assert.match(home, /:href="item\.src" data-lightbox/)
  assert.match(home, /\/docs\/CONTRIBUTING\.html/)
})
