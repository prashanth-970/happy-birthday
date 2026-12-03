import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base = '/happy-birthday/' for GitHub Pages project site, '/' for local dev / previews
const base = process.env.GITHUB_PAGES === '1' ? '/happy-birthday/' : '/'

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    open: true,
    allowedHosts: true,
  },
})
