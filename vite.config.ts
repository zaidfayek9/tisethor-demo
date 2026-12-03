import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from https://zaidfayek9.github.io/tisethor-demo/ on GitHub Pages.
export default defineConfig({
  base: '/tisethor-demo/',
  plugins: [react()],
})
