import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativa: funciona igual en https://usuario.github.io/ y en
// https://usuario.github.io/nombre-del-repo/ sin tocar nada.
export default defineConfig({
  base: './',
  plugins: [react()],
})
