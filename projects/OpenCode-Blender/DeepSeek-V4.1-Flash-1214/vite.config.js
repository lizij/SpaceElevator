import { defineConfig } from 'vite';

export default defineConfig({
  // 合集要求：相对路径，产物可放在任意子路径（GitHub Pages 项目页）
  base: './',
  server: { host: '127.0.0.1', port: 5187, strictPort: true },
  preview: { host: '127.0.0.1', port: 4187, strictPort: true },
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three/')) return 'three';
          return undefined;
        },
      },
    },
  },
});
