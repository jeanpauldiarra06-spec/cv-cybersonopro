import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Permet d'ouvrir le site par double-clic (file://), où les navigateurs
// bloquent les scripts de type "module" et les ressources "crossorigin".
function fileProtocolSupport() {
  return {
    name: 'file-protocol-support',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler: (html) =>
        html
          .replace(/\s*<!-- file-redirect -->[\s\S]*?<!-- \/file-redirect -->/, '')
          .replace(/<script type="module" crossorigin/g, '<script defer')
          .replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"'),
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), fileProtocolSupport()],
  build: {
    modulePreload: false,
    cssCodeSplit: false,
    rollupOptions: { output: { format: 'iife' } },
  },
})
