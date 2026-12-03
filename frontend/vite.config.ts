import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // separa librerías de animación para mejor caché
        manualChunks(id: string) {
          if (id.includes('node_modules/gsap') || id.includes('@gsap')) return 'gsap'
          if (id.includes('framer-motion') || id.includes('motion-dom')) return 'motion'
        },
      },
    },
  },
})
