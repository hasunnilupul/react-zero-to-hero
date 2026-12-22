import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react(), visualizer({ filename: 'stats.html', gzipSize: true })],
  // 'hidden' creates source maps without linking to them from the public files.
  // Upload them to your monitoring service, then delete them before you deploy.
  build: { sourcemap: 'hidden' },
  test: { environment: 'jsdom', setupFiles: './test/setup.ts' },
});
