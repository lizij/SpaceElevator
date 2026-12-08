import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: { chunkSizeWarningLimit: 740 }, // The renderer stays in one chunk for the standalone build.
});
