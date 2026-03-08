import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import electron from 'vite-plugin-electron'

const isServe = process.env.VITE_DEV_SERVER_URL !== undefined

export default defineConfig({
  plugins: [
    react(),
    electron([
      {
        entry: 'src/main/index.ts',
        vite: {
          build: {
            sourcemap: isServe,
            minify: !isServe,
          },
        },
      },
      {
        entry: 'src/preload/index.ts',
        vite: {
          build: {
            sourcemap: isServe,
          },
        },
      },
    ]),
  ],
  build: {
    rollupOptions: {
      external: ['electron'],
    },
  },
})


