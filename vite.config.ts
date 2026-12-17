import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  if (!env.BASE_API_URL) {
    throw new Error('BASE_API_URL must be set in the .env file');
  }

  return {
    plugins: [react()],
    server: {
      port: 5173,
      strictPort: true,
      proxy: {
        '/lcr-api': {
          target: env.BASE_API_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/lcr-api/, ''),
        },
      },
      headers: {
        'Cross-Origin-Opener-Policy': 'same-origin',
        'Cross-Origin-Embedder-Policy': 'credentialless'
      }
    }
  };
});