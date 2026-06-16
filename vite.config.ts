import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Keeps asset links working on GitHub Pages project URLs like /your-repo-name/
  base: './',
});
