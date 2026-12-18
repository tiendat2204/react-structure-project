import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src')
    }
  },
  test: {
    globals: true,
    environment: 'jsdom',
    env: { VITE_USE_MOCKS: 'true', VITE_API_BASE_URL: 'http://localhost/api' },
    setupFiles: ['./src/__tests__/setup.ts'],
    css: true,
    include: ['src/**/*.test.{ts,tsx}', 'tests/unit/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: ['node_modules/', 'src/__tests__/', 'src/routeTree.gen.ts', 'src/components/ui/**']
    }
  }
})
