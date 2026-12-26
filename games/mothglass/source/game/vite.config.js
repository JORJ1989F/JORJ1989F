import { defineConfig } from 'vite';
export default defineConfig({ base: './', define: { __BUILT__: JSON.stringify(process.env.BUILT || new Date().toISOString()) }, build: { outDir: 'dist', assetsInlineLimit: 0, chunkSizeWarningLimit: 3000, target: 'es2022' } });
