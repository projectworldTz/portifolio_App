import { Outlet } from 'react-router-dom'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/common/WhatsAppButton'
import { useHashScroll, usePageViewTracking } from '@/hooks/useSiteTracking'

export default function MainLayout() {
  usePageViewTracking()
  useHashScroll()

  return (
    <div className="site-canvas flex min-h-svh flex-col font-display text-neutral-950 antialiased">
      <a
        href="#main-content"
        className="skip-link rounded-full bg-neutral-950 px-4 py-2 text-sm font-semibold text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
