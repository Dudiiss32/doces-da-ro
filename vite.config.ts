import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuração do site normal ("npm run build" gera a pasta dist/, que o Cloudflare publica).
// A versão em arquivo único fica em vite.arquivo-unico.config.ts.
export default defineConfig({
  plugins: [react()],
});
