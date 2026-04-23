import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/listen': 'http://localhost:5001',
      '/ping': 'http://localhost:5001',
    },
  },
});
