import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const distServerDir = path.join(rootDir, 'dist-server')

const templatePath = path.join(distDir, 'index.html')
const template = fs.readFileSync(templatePath, 'utf-8')

const serverEntryUrl = pathToFileURL(path.join(distServerDir, 'entry-server.js')).href
const { render } = await import(serverEntryUrl)

// 1. Prerender homepage (/)
const homeHtml = render('/')
const finalHome = template.replace('<!--app-html-->', homeHtml)
fs.writeFileSync(templatePath, finalHome, 'utf-8')

// 2. Prerender 404 page (/404.html)
const notFoundHtml = render('/404')
const final404 = template
  .replace('<!--app-html-->', notFoundHtml)
  .replace(
    /<title>.*?<\/title>/,
    '<title>404 — Page Not Found | Degitex</title>'
  )
  .replace(
    /content="index, follow[^"]*"/,
    'content="noindex, follow"'
  )
  .replace(/<link rel="canonical"[^>]*>\s*/i, '')

fs.writeFileSync(path.join(distDir, '404.html'), final404, 'utf-8')

// 3. Remove temporary SSR build artifacts
fs.rmSync(distServerDir, { recursive: true, force: true })

console.log('Prerendered dist/index.html and dist/404.html successfully.')
