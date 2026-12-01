import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import Container from '@/components/common/Container'

interface PageHeaderProps {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  children?: ReactNode
}

/** Shared hero band used at the top of the inner public pages. */
export default function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden pb-14 pt-14 sm:pb-20 sm:pt-20">
      <div aria-hidden className="dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <Container>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
          <p className="inline-flex items-center gap-2 rounded-full border border-neutral-900/10 bg-white/70 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-neutral-600 backdrop-blur">
            <span className="eyebrow-dot h-1.5 w-1.5 rounded-full bg-indigo-500" />
            {eyebrow}
          </p>
          <h1 className="mt-6 max-w-4xl text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-neutral-950 sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          {description && <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-neutral-600">{description}</p>}
          {children}
        </motion.div>
      </Container>
    </section>
  )
}
