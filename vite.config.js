import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('chart.js') || id.includes('react-chartjs-2')) return 'chart';
            if (id.includes('react-router')) return 'router';
            if (id.includes('@tanstack')) return 'react-query';
            if (id.includes('lucide-react')) return 'icons';
            if (id.includes('react-dom') || id.includes('scheduler') || id.includes('react')) return 'react';
            return 'vendor';
          }
        },
      },
    },
    chunkSizeWarningLimit: 900,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/components': path.resolve(__dirname, './src/components'),
      '@/pages': path.resolve(__dirname, './src/pages'),
      '@/store': path.resolve(__dirname, './src/store'),
      '@/types': path.resolve(__dirname, './src/types'),
      '@/api': path.resolve(__dirname, './src/api'),
      '@/mock': path.resolve(__dirname, './src/mock'),
      '@/utils': path.resolve(__dirname, './src/utils'),
    },
  },
})
