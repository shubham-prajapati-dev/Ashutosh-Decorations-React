import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { build } from 'vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

test('The real React tree renders an accessible gallery, navigation and enquiry form', async () => {
  const outDir = await mkdtemp(resolve('node_modules/.ashutosh-test-'))
  try {
    const result = await build({
      logLevel: 'error',
      build: { ssr: 'src/App.jsx', outDir, copyPublicDir: false, emptyOutDir: false },
    })
    const entry = result.output.find(file => file.isEntry)
    const { default: App } = await import(pathToFileURL(resolve(outDir, entry.fileName)))
    const shell = await readFile('index.html', 'utf8')
    const page = shell.replace('<div id="root"></div>', () =>
      '<div id="root">' + renderToStaticMarkup(createElement(App)) + '</div>')
    const ids = Array.from(page.matchAll(/ id="([^"]+)"/g), match => match[1])
    assert.equal(ids.length, new Set(ids).size)
    for (const [, id] of page.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), id)
    for (const name of ['name', 'phone', 'venue', 'event', 'date', 'ideas']) {
      assert.ok(page.includes('name="' + name + '"'), name)
    }
    assert.equal((page.match(/aria-pressed=/g) || []).length, 7)
    assert.equal((page.match(/type="submit"/g) || []).length, 2)
    assert.ok(ids.includes('catalogue'))
    assert.equal((page.match(/href="#catalogue"/g) || []).length, 2)
    const catalogueLinks = page.match(/<a [^>]*href="\.\/Ashutosh-Decorations-Catalogue\.pdf"[^>]*>/g) || []
    assert.equal(catalogueLinks.length, 3)
    assert.equal(catalogueLinks.filter(link => link.includes('target="_blank"')).length, 2)
    assert.ok(catalogueLinks.some(link => link.includes('download="Ashutosh-Decorations-Catalogue.pdf"')))
    for (const number of [1, 5, 10]) {
      const preview = './assets/catalogue-' + number + '.webp'
      assert.ok(page.includes('src="' + preview + '"'))
      assert.ok((await readFile('public/' + preview)).length > 0)
    }
    for (const link of ['tel:+919140085637','https://wa.me/919140085637','mailto:ashutoshdecorations@gmail.com']) {
      assert.ok(page.includes('href="' + link + '"'))
    }
    assert.doesNotMatch(page, /undefined|�/)
  } finally {
    await rm(outDir, { recursive: true, force: true })
  }
})

