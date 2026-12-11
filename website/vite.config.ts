import { defineConfig } from 'vite'

// Relative base so the built site works from any GitHub Pages project path
// (e.g. https://<user>.github.io/ROAA/) as well as a custom domain root.
export default defineConfig({
  base: './',
})
