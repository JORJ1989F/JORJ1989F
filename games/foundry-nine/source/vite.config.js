import { defineConfig } from 'vite';
export default defineConfig({ base: './', publicDir: 'public', define: { __BUILD__: JSON.stringify(process.env.BUILD_TIME || new Date().toISOString()) }, build: { outDir: 'dist', assetsDir: 'js', target: 'es2022', assetsInlineLimit: 0, chunkSizeWarningLimit: 4000, modulePreload: { polyfill: false } } });
