import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/logoped-web-site/' : '/',
  plugins: [react()],
  server: {
    allowedHosts: true,
  },
});
