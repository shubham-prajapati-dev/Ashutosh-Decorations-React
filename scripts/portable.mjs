import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Script } from 'node:vm'

const read = file => readFileSync(join('dist', file), 'utf8')
const encode = file => readFileSync(join('dist/assets', file)).toString('base64')
const photos = Object.fromEntries(
  readdirSync('dist/assets').filter(file => file.endsWith('.webp')).map(file =>
    [file.slice(0, -5), 'data:image/webp;base64,' + encode(file)]
  )
)

let html = read('index.html')
const script = html.match(/<script [^>]*src="([^"]+\.js)"[^>]*><\/script>/)
const style = html.match(/<link [^>]*href="([^"]+\.css)"[^>]*>/)
if (!script || !style) throw new Error('Expected one Vite JS entry point and stylesheet.')
const code = read(script[1])
const catalogue = readFileSync(join('dist', 'Ashutosh-Decorations-Catalogue.pdf')).toString('base64')
// The portable version must run from disk with no module imports.
new Script(code)
const inline = [
  '<script type="application/json" id="embedded-photos">' + JSON.stringify(photos) + '</script>',
  '<script type="application/octet-stream" id="embedded-catalogue">' + catalogue + '</script>',
  `<script>
    (() => {
      const source = document.getElementById('embedded-catalogue')
      const binary = atob(source.textContent)
      const bytes = new Uint8Array(binary.length)
      for (let i = 0; i < binary.length; ++i) bytes[i] = binary.charCodeAt(i)
      source.remove()
      const pdf = new Blob([bytes], { type: 'application/pdf' })
      document.getElementById('root').dataset.catalogue = URL.createObjectURL(pdf)
    })()
  </script>`,
  '<script>' + code.replaceAll(/<\/script/gi, '<\\/script') + '</script>',
].join('\n')

html = html
  .replace(script[0], '')
  .replace(style[0], () => '<style>' + read(style[1]) + '</style>')
  .replace(/<link rel="preload"[^>]*>/g, '')
  .replace(/<link [^>]*fonts\.googleapis\.com[^>]*>/g, '')
  .replace('./assets/flower.svg', 'data:image/svg+xml;base64,' + encode('flower.svg'))
  .replace('</body>', () => inline + '\n</body>')

if (/<script [^>]*src=|<link [^>]*href="\.\/assets\//.test(html)) throw new Error('Unbundled resource found')
mkdirSync('portable', { recursive: true })
writeFileSync('portable/Ashutosh-Decorations-React.html', html)
console.log('Created the standalone React page with ' + Object.keys(photos).length + ' photos.')

