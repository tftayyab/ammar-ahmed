import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Netlify serves this site from the domain root; keep built chunk URLs absolute.
  base: '/',
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('/node_modules/three/') ||
            id.includes('/node_modules/@react-three/') ||
            id.includes('/node_modules/three-stdlib/')
          ) return 'three-runtime';
          if (id.includes('/node_modules/gsap/')) return 'gsap-runtime';
          return undefined;
        },
      },
    },
  },
});
