import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// "npm run build:arquivo-unico": junta o site todo num index.html só, útil para mostrar sem servidor.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  build: { outDir: 'dist-arquivo-unico' },
});
