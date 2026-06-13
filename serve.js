/**
 * Tharaa — local dev server
 * Run: node serve.js
 * Then open: http://localhost:8080
 * No npm install needed — uses only Node.js built-ins.
 */
const http = require('http')
const fs   = require('fs')
const path = require('path')

const PORT = 8080
const ROOT = __dirname

const MIME = {
  '.html': 'text/html',
  '.css':  'text/css',
  '.js':   'application/javascript',
  '.json': 'application/json',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
}

http.createServer((req, res) => {
  // Default to tharaa.html for every route (SPA)
  let filePath = path.join(ROOT, req.url === '/' ? 'tharaa.html' : req.url)

  // If the requested file doesn't exist, serve tharaa.html (SPA fallback)
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(ROOT, 'tharaa.html')
  }

  const ext  = path.extname(filePath)
  const mime = MIME[ext] || 'application/octet-stream'

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404)
      res.end('Not found')
      return
    }
    res.writeHead(200, { 'Content-Type': mime })
    res.end(data)
  })
}).listen(PORT, () => {
  console.log('\n✦ Tharaa is running!')
  console.log(`  Open this in Chrome: http://localhost:${PORT}\n`)
})
