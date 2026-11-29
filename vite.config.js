import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { sendContactMessage } from './api/_telegram.js'

// Serves POST /api/contact during `npm run dev`, mirroring the Vercel function.
// Reads TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID (or the older VITE_ names) from .env or src/.env.
function contactApi() {
  return {
    name: 'contact-api',
    configureServer(server) {
      const env = { ...loadEnv(server.config.mode, 'src', ''), ...loadEnv(server.config.mode, process.cwd(), '') }
      const token = env.TELEGRAM_BOT_TOKEN || env.VITE_TELEGRAM_BOT_TOKEN
      const chatId = env.TELEGRAM_CHAT_ID || env.VITE_TELEGRAM_CHAT_ID

      server.middlewares.use('/api/contact', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          return res.end()
        }
        let raw = ''
        req.on('data', (chunk) => (raw += chunk))
        req.on('end', async () => {
          let body = {}
          try {
            body = JSON.parse(raw || '{}')
          } catch {
            // invalid JSON — treated as empty body
          }
          const result = await sendContactMessage(body, { token, chatId }).catch(() => ({ status: 500 }))
          res.statusCode = result.status
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: result.status === 200, error: result.error }))
        })
      })
    },
  }
}

export default defineConfig({
  plugins: [
    tailwindcss(),
    contactApi(),
  ],
  build: {
    // Keep SVG logos as cached files: inlined, they would repeat in the prerendered HTML
    assetsInlineLimit: (file) => (file.endsWith('.svg') ? false : undefined),
  },
})
