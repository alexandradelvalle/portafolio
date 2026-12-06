import { existsSync, readdirSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const directorioAudio = new URL('./public/audio/', import.meta.url)
const archivosAudio = existsSync(directorioAudio)
  ? readdirSync(directorioAudio, { withFileTypes: true })
    .filter((archivo) => archivo.isFile())
    .map((archivo) => `/audio/${archivo.name}`)
  : []

// https://vite.dev/config/
export default defineConfig({
  define: { __ARCHIVOS_AUDIO__: JSON.stringify(archivosAudio) },
  plugins: [react(), tailwindcss()],
})
