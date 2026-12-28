import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { prepareCatalogue } from './scripts/catalogue.mjs'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'prepare-catalogue',
      configResolved({ root }) {
        prepareCatalogue(root)
      },
    },
  ],
  base: './',
  build: { outDir: 'dist' },
})

