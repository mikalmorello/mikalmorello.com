import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

// logo.svg wraps its path data across lines, which breaks the shapes when turned
// into a component. Join the lines and drop its unused <style> block, as the old
// build did. The file itself is not changed.
const tidySvg = (code) =>
  code.replace(/<style[\s\S]*?<\/style>/g, '').replace(/(&#(9|10|13);|[\t\r\n])+/g, ' ');

export default defineConfig({
  plugins: [react(), svgr({ svgrOptions: { plugins: [tidySvg, '@svgr/plugin-jsx'] } })],
  build: { outDir: 'build', assetsDir: 'static' },
});
