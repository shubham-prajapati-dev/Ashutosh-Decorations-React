import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// Keep the original bytes intact across the two source files. Vite serves one PDF.
const sourceHash = 'ca4eedda7bb241d974525461e79e5a8663dbeef7de16d0ebe88943488fe85d69'
const hash = bytes => createHash('sha256').update(bytes).digest('hex')

export function prepareCatalogue(root) {
  const output = join(root, 'public', 'Ashutosh-Decorations-Catalogue.pdf')
  const parts = ['catalogue.part1', 'catalogue.part2'].map(file =>
    readFileSync(join(root, 'catalogue', file))
  )
  const original = Buffer.concat(parts)
  if (hash(original) !== sourceHash) {
    throw new Error('Catalogue files do not match the original PDF. Check both parts in catalogue/.')
  }
  if (!existsSync(output) || hash(readFileSync(output)) !== sourceHash) {
    writeFileSync(output, original)
  }
}

