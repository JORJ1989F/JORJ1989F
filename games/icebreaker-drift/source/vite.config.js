import { defineConfig } from 'vite';
export default defineConfig({ base: './', build: { outDir: 'dist', assetsInlineLimit: 0, chunkSizeWarningLimit: 3000, target: 'es2022' } });
