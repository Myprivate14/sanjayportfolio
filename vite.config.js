import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' keeps asset paths relative so the site works when hosted
// from a repository sub-path (e.g. GitHub Pages project sites).
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    host: '0.0.0.0',
    // Allow the Arena preview host (and any *.e2b.app domain) in dev only.
    allowedHosts: ['.e2b.app']
  },
  build: {
    target: 'es2019',
    sourcemap: false
  }
})
