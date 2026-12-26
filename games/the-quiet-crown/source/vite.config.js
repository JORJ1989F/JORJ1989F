import { defineConfig } from 'vite';
export default defineConfig({ base: './', publicDir: 'public', build: { outDir: 'dist', assetsDir: 'app', target: 'es2022', chunkSizeWarningLimit: 3000, modulePreload: false } });
