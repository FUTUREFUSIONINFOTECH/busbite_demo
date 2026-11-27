
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

const isGitHubPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  // GitHub Pages repository base path
  base: isGitHubPages ? '/busbite_demo/' : '/',

  plugins: [
    react(),
    tailwindcss(),

    // Copy dynamically referenced source assets
    {
      name: 'copy-unbundled-src-assets',
      apply: 'build',

      closeBundle() {
        const distDir = path.resolve(rootDir, 'dist');
        const srcAssets = path.resolve(rootDir, 'src/assets');
        const distAssets = path.resolve(distDir, 'src/assets');

        if (!fs.existsSync(srcAssets)) {
          console.warn('src/assets directory not found');
          return;
        }

        if (!fs.existsSync(distDir)) {
          console.warn('dist directory not found');
          return;
        }

        fs.cpSync(srcAssets, distAssets, {
          recursive: true,
          force: true,
        });

        console.log(
          'BusBite assets copied successfully to dist/src/assets'
        );
      },
    },
  ],

  resolve: {
    alias: {
      '@': rootDir,
    },
  },

  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,

    hmr: process.env.DISABLE_HMR !== 'true',

    watch:
      process.env.DISABLE_HMR === 'true'
        ? null
        : {},
  },

  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'assets',
    sourcemap: true,
  },
});
