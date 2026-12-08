import { defineConfig } from 'vite';
import { resolve, join } from 'path';

const INPUT_DIR = './vite_assets';
const OUTPUT_DIR = './vite_assets_dist';

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(INPUT_DIR),
    },
  },
  root: resolve(INPUT_DIR),
  base: '/static/', // This should match Django's settings.STATIC_URL
  build: {
    manifest: true,
    outDir: resolve(OUTPUT_DIR),
    // Where Vite will save its output files.
    // This should be something in your settings.STATICFILES_DIRS
    emptyOutDir: true,
    rollupOptions: {
      input: {
        'index': join(INPUT_DIR, '/js/index.js'),
      },
    },
  },
  server: { port: 5173, host: "0.0.0.0" }
});