import path, { resolve } from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import autoprefixer from 'autoprefixer';
import checkerPlugin from 'vite-plugin-checker';
import tsconfigPaths from 'vite-tsconfig-paths';

// vite-plugin-checker 0.4 is CommonJS: default export lands under .default
const checker = checkerPlugin.default ?? checkerPlugin;

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: './',
  build: {
    sourcemap: true,
    rollupOptions: {
      input: {
        main: resolve(rootDir, 'index.html'),
      },
    },
    cssCodeSplit: false,
  },
  css: {
    postcss: {
      plugins: [autoprefixer()],
    },
  },
  plugins: [
    tsconfigPaths(),
    checker({
      typescript: true,
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(rootDir, './src'),
    },
  },
});
