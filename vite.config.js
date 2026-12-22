import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    // three.js is ~900 kB on its own; it is already isolated in a lazy chunk
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Keep the 3D stack in its own long-cacheable chunk, loaded only
        // by the lazy 3D scenes, and the animation libs separate from app code.
        manualChunks(id) {
          // Vite's preload helper must not end up inside the lazy 3D chunk,
          // otherwise the entry would import (and preload) three.js eagerly.
          if (id.includes('vite/preload-helper') || id.includes('commonjsHelpers')) return 'react-vendor'
          if (!id.includes('node_modules')) return
          if (/node_modules\/(three|three-stdlib|@react-three|postprocessing|three-mesh-bvh|troika-|camera-controls|maath|meshline|stats-gl|@monogrid|detect-gpu|hls\.js)/.test(id)) {
            return 'three-vendor'
          }
          if (/node_modules\/(gsap|@gsap)/.test(id)) return 'gsap-vendor'
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react-vendor'
        },
      },
    },
  },
})
