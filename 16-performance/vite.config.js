import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';

// `pnpm analyze` writes stats.html, a map of what is inside your bundle.
export default defineConfig(({ mode }) => ({
  plugins: [react(), mode === 'analyze' && visualizer({ filename: 'stats.html', gzipSize: true })],
}));
