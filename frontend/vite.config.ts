import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// Em dev container, o backend Django roda no host `backend` (compose service).
// Quando rodando fora de container (host), trocar via VITE_API_BASE_URL no .env.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    // Bind mount no Docker Desktop (macOS/Windows) não propaga fs events —
    // sem polling, HMR não detecta mudanças nos arquivos do host.
    watch: {
      usePolling: true,
      interval: 300,
    },
    // Porta exposta no host pode ser diferente da interna (ex.: 15173 → 5173);
    // sem clientPort, o WebSocket do HMR tenta conectar na porta errada.
    hmr: {
      clientPort: Number(process.env.FRONTEND_HOST_PORT) || 5173,
    },
    proxy: {
      '/api': {
        target: 'http://backend:8000',
        changeOrigin: true,
      },
    },
  },
});
