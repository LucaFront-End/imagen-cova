import { appendFileSync, readFileSync, writeFileSync } from 'node:fs'

const packages = [
  'react', 'react-dom', 'scheduler',
  '@fontsource/instrument-serif', '@fontsource/bodoni-moda', '@fontsource-variable/dm-sans',
]
const notices = packages.map(pkg =>
  pkg + '\n' + readFileSync('node_modules/' + pkg + '/LICENSE', 'utf8')
).join('\n\n')

if (process.argv[2] === 'demo') {
  appendFileSync('demo/index.html', '\n<!--\n' + notices.replaceAll('-->', '-- >') + '\n-->\n')
} else {
  writeFileSync('dist/licenses.txt', notices)
}
