import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource/bodoni-moda/latin-500.css'
import '@fontsource-variable/dm-sans'
import './base.css'
import './cover.css'
import './sections.css'
import App from './App'
import './editorial.css'

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
