import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 8888,
    strictPort: true,
    hmr: {
      overlay: false,
    }
  },
  optimizeDeps: {
    // Specifically including these ensures CommonJS libraries are correctly converted to ESM
    // to fix the "does not provide an export named 'default'" error.
    include: [
      'three', 
      '@react-three/fiber', 
      '@react-three/drei', 
      'framer-motion',
      'use-sync-external-store/shim/with-selector'
    ],
    esbuildOptions: {
      target: 'esnext'
    }
  }
})
