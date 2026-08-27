import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base:"/React-App/",
  plugins: [react()],
  // Relative base so the built assets work at username.github.io/repo-name/
  base: './',
})
