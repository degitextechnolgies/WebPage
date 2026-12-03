import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import './style.css'

const rootElement = document.getElementById('app')
const pathname = typeof window !== 'undefined' ? window.location.pathname : '/'

if (rootElement) {
  const app = (
    <React.StrictMode>
      <App pathname={pathname} />
    </React.StrictMode>
  )

  if (rootElement.innerHTML.trim() && !rootElement.innerHTML.includes('<!--app-html-->')) {
    hydrateRoot(rootElement, app)
  } else {
    createRoot(rootElement).render(app)
  }
}
