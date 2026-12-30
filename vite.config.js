import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

// The logo needs the same SVG clean-up the old build tool applied, or it renders broken.
const svgrOptions = {
  plugins: ['@svgr/plugin-svgo', '@svgr/plugin-jsx'],
  svgoConfig: { plugins: [{ name: 'preset-default', params: { overrides: { cleanupIds: false } } }] },
};

export default defineConfig({
  plugins: [react(), svgr({ svgrOptions })],
  build: { outDir: 'build', assetsDir: 'static' },
});
