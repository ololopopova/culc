import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
  preview: {
    allowedHosts: ['.ngrok-free.app', '.ngrok.io', '.ngrok.app', 'localhost'],
  },
  server: {
    allowedHosts: ['.ngrok-free.app', '.ngrok.io', '.ngrok.app', 'localhost'],
  },
});
