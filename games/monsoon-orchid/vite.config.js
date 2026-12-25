import { defineConfig } from 'vite'; export default defineConfig({ base: './', server: { port: 5173, hmr: false }, build: { target: 'es2022', chunkSizeWarningLimit: 3000 } });
