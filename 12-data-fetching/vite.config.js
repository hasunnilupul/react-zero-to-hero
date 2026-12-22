import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mockApi } from './server/mockApi.js';

// mockApi() adds a small in-memory /api to both `pnpm dev` and `pnpm preview`.
export default defineConfig({ plugins: [react(), mockApi()] });
