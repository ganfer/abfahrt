// Generated website files have canonical Markdown sources in the repository.
export function editSourcePath(path) {
  const relative = path.replace(/^src\//, '')
  if (relative === 'installation.md') return 'README.md'
  if (relative === 'changelog.md') return 'CHANGELOG.md'
  if (relative === 'downloads.md') return 'site/scripts/prepare.mjs'
  if (relative === 'docs/index.md') return 'docs/README.md'
  if (relative.startsWith('docs/')) return relative
  return 'site/src/' + relative
}
