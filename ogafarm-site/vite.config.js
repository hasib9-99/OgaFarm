import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Makes /api/chat work during `npm run dev`. In production server/index.js does this.
const chatApi = {
  name: 'ogafarm-chat',
  async configureServer(server) {
    const { createChat } = await import('./server/chat.js')
    server.middlewares.use('/api/chat', createChat({ ...process.env, ...loadEnv('development', server.config.envDir || server.config.root, '') }))
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), chatApi],
})
