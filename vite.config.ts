import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// "npm run build" gera o site normal (pasta dist/) para publicar no Cloudflare Pages.
// "npm run build:arquivo-unico" junta tudo num index.html só, útil para mostrar o projeto.
export default defineConfig(({ mode }) => ({
  plugins: mode === 'arquivo-unico' ? [react(), viteSingleFile()] : [react()],
  build: { outDir: mode === 'arquivo-unico' ? 'dist-arquivo-unico' : 'dist' },
}));
