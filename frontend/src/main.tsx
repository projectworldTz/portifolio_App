import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.tsx'
import ErrorBoundary from '@/components/common/ErrorBoundary'
import { AuthProvider } from '@/contexts/AuthContext'
import { SiteDataProvider } from '@/contexts/SiteDataContext'
import { ToastProvider } from '@/contexts/ToastContext'

// Build-time head tags (scripts/prerender-seo.mjs) are removed so react-helmet-async owns the head.
document.querySelectorAll('[data-prerender]').forEach((el) => el.remove())

document.documentElement.classList.remove('dark')
localStorage.removeItem('theme')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <HelmetProvider>
        <AuthProvider>
          <SiteDataProvider>
            <ToastProvider>
              <BrowserRouter>
                <App />
              </BrowserRouter>
            </ToastProvider>
          </SiteDataProvider>
        </AuthProvider>
      </HelmetProvider>
    </ErrorBoundary>
  </StrictMode>,
)
