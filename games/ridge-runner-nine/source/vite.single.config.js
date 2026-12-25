import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
export default defineConfig({ base: './', plugins: [viteSingleFile()], build: { target: 'es2022', outDir: 'dist-single', assetsInlineLimit: 1e8, chunkSizeWarningLimit: 9000 } });
