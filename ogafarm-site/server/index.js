// Production server: serves the built website (dist/) and the chat. Start with: npm run build, then npm start
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { extname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createChat } from './chat.js'

const root = fileURLToPath(new URL('..', import.meta.url))
if (existsSync(resolve(root, '.env'))) process.loadEnvFile(resolve(root, '.env'))

const dist = resolve(root, 'dist')
const chat = createChat(process.env)
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.json': 'application/json', '.txt': 'text/plain', '.woff2': 'font/woff2' }

createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    if (path === '/api/chat') return await chat(req, res)
    const file = resolve(dist, `.${path.endsWith('/') ? `${path}index.html` : path}`)
    if (!file.startsWith(dist + sep)) throw new Error('outside dist')
    const data = await readFile(file)
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': path.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache' })
    res.end(data)
  } catch {
    if (!res.headersSent) res.writeHead(404, { 'Content-Type': 'text/plain' })
    res.end('Not found')
  }
}).listen(process.env.PORT || 3000, () => console.log(`OgaFarm is running on port ${process.env.PORT || 3000}`))
