import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base is "/" so the site works on Vercel, Netlify, or a custom domain root.
export default defineConfig({
  plugins: [react()],
  base: '/',
});
