import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// /api/* is forwarded to Express with the /api prefix removed
const proxy = { '/api': { target: 'http://localhost:4000', rewrite: (p) => p.replace(/^\/api/, '') } };

export default defineConfig({ plugins: [react()], server: { proxy }, preview: { proxy } });
