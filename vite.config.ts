/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/library-lending/',
  test: {
    environment: 'jsdom',
    setupFiles: './src/tests/setup.ts',
  },
})