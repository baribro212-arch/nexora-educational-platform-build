import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `npm run build -- --mode preview` produces a build that can be hosted from any
// sub-folder: relative asset paths, and in-memory routing (see src/main.tsx).
// Set BASE_PATH to host the normal build below the root of a domain, as GitHub Pages does.
export default defineConfig(({ mode }) => ({
  base: mode === 'preview' ? './' : (process.env.BASE_PATH ?? '/'),
  plugins: [react(), tailwindcss()],
}))
