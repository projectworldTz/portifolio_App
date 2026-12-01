import { Outlet, useLocation } from 'react-router-dom'
import { MotionConfig, motion } from 'framer-motion'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/common/WhatsAppButton'
import { useHashScroll, usePageViewTracking } from '@/hooks/useSiteTracking'
import { EASE_OUT } from '@/design/motion'

export default function MainLayout() {
  usePageViewTracking()
  useHashScroll()
  const { pathname } = useLocation()

  return (
    // reducedMotion="user": transform/scale animations are skipped for visitors
    // who ask their OS for reduced motion; content still fades in and stays readable.
    <MotionConfig reducedMotion="user">
      <div className="site-canvas relative isolate flex min-h-svh flex-col font-display text-neutral-950 antialiased">
        {/* Very subtle ambient light behind the whole site (GPU transforms only; static when motion is reduced) */}
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="ambient-b absolute -right-40 top-[30%] h-[34rem] w-[34rem] rounded-full bg-indigo-200/20 blur-3xl" />
          <div className="ambient-a absolute -left-40 bottom-[-10%] h-[30rem] w-[30rem] rounded-full bg-sky-200/20 blur-3xl" />
        </div>
        <a href="#main-content" className="skip-link rounded-full bg-neutral-950 px-4 py-2 text-sm font-semibold text-white">
          Skip to content
        </a>
        <Navbar />
        {/* Page transition: each route fades in (no exit delay, so navigation stays instant). */}
        <motion.main
          key={pathname}
          id="main-content"
          tabIndex={-1}
          className="flex-1 outline-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
        >
          <Outlet />
        </motion.main>
        <Footer />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  )
}
