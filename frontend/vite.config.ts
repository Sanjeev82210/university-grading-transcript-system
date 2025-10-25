import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { // <-- ADD THIS BLOCK
    proxy: {
      // This will proxy any request starting with /api
      // to your backend server running on port 8080
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        // Optional: if you don't want '/api' to be part of the forwarded request
        // rewrite: (path) => path.replace(/^\/api/, '') 
      }
    }
  }
})