import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The SSR build only produces the server bundle used for prerendering, so skip copying /public into it.
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: { copyPublicDir: !isSsrBuild },
}))
