import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `npm run build -- --mode preview` produces a build that can be hosted from any
// sub-folder: relative asset paths, and in-memory routing (see src/main.tsx).
export default defineConfig(({ mode }) => ({
  base: mode === 'preview' ? './' : '/',
  plugins: [react(), tailwindcss()],
}))
