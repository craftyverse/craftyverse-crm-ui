import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@extras': fileURLToPath(new URL('./extras', import.meta.url)),
    },
  },
  server: {
    port: 5174,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
    coverage: {
      provider: 'v8',
      reporter: ['text'],
      include: [
        'src/App.tsx',
        'src/components/**/*.tsx',
        'src/features/**/*.tsx',
        'src/providers/**/*.{ts,tsx}',
        'src/utils/**/*.ts',
      ],
      exclude: [
        '**/*.test.*',
        '**/*.stories.*',
        '**/index.ts',
        'src/components/utils/**',
        'src/components/controls/CrmInput/CrmTextInput/CrmEmailInput.tsx',
        'src/features/Institutions/components/InstitutionOverviewCard/**',
        'src/features/Institutions/pages/InstitutionOverviewPage/**',
      ],
    },
  },
})
