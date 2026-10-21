import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the site from /cv-webpage-react/
  base: '/cv-webpage-react/',
  build: {
    rollupOptions: {
      output: {
        // React rarely changes, so a separate chunk stays cached across content deploys
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|scheduler|react-i18next|i18next)\//.test(id)) return 'react'
        }
      }
    }
  }
})
