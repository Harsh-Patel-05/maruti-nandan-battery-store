import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages project site: https://harsh-patel-05.github.io/maruti-nandan-battery-store/
export default defineConfig({
  base: process.env.VITE_BASE || '/maruti-nandan-battery-store/',
  plugins: [react()],
})
