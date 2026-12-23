import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative base works for both https://<user>.github.io/ and https://<user>.github.io/<repo>/
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
