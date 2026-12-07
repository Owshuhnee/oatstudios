import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Any request the React app makes to /api/... is forwarded to the
    // ASP.NET Core API. The browser thinks it's talking to one server,
    // so we avoid CORS headaches while developing.
    proxy: {
      '/api': 'http://localhost:5115',
    },
  },
})
