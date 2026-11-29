import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { resolve, dirname } from 'node:path'
import { releaseInfo } from './prepare.mjs'

export function deploymentFingerprint(tree, info) {
  return createHash('sha256')
    .update(JSON.stringify({ tree, stable: info.stable, preview: info.preview }))
    .digest('hex')
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
  const tree = execFileSync('git', ['ls-tree', 'HEAD', '--', 'site', 'docs', 'README.md', 'CHANGELOG.md', '.github/workflows/website.yml'], { cwd: root, encoding: 'utf8' })
  const readme = readFileSync(resolve(root, 'README.md'), 'utf8')
  const latest = JSON.parse(readFileSync(process.env.SITE_STABLE_FILE, 'utf8'))
  const releases = JSON.parse(readFileSync(process.env.SITE_RELEASES_FILE, 'utf8')).flat()
  process.stdout.write(deploymentFingerprint(tree, releaseInfo(readme, releases, latest)) + '\n')
}
