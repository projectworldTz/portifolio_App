import type { ReactNode } from 'react'
import Container from '@/components/common/Container'
import { Reveal } from '@/components/motion/Reveal'

type Tone = 'plain' | 'muted' | 'dark'

interface SectionProps {
  id: string
  index?: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  children: ReactNode
  tone?: Tone
  aside?: ReactNode
}

const TONES: Record<Tone, { section: string; eyebrow: string; index: string; rule: string; title: string; intro: string }> = {
  plain: {
    section: 'border-t border-neutral-900/[0.07]',
    eyebrow: 'text-neutral-500',
    index: 'text-indigo-600',
    rule: 'bg-neutral-300',
    title: 'text-neutral-950',
    intro: 'text-neutral-600',
  },
  muted: {
    section: 'border-t border-neutral-900/[0.07] bg-white/60',
    eyebrow: 'text-neutral-500',
    index: 'text-indigo-600',
    rule: 'bg-neutral-300',
    title: 'text-neutral-950',
    intro: 'text-neutral-600',
  },
  // Deep navy "document" band — used for the CV / experience chapter.
  dark: {
    section: 'cv-navy relative isolate overflow-hidden text-slate-200',
    eyebrow: 'text-slate-400',
    index: 'text-indigo-300',
    rule: 'bg-white/20',
    title: 'text-white',
    intro: 'text-slate-300',
  },
}

/**
 * Consistent section frame for the story-driven homepage: a numbered eyebrow,
 * a heading and optional intro (revealed on scroll), then the section content.
 */
export default function Section({ id, index, eyebrow, title, intro, children, tone = 'plain', aside }: SectionProps) {
  const t = TONES[tone]
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-24 py-20 sm:py-28 ${t.section}`}>
      {tone === 'dark' && (
        <>
          <div aria-hidden className="dot-grid-light absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
          <div aria-hidden className="absolute -top-40 right-[-10%] -z-10 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl" />
        </>
      )}
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] ${t.eyebrow}`}>
              {index && <span className={t.index}>{index}</span>}
              {index && <span aria-hidden className={`h-px w-8 ${t.rule}`} />}
              {eyebrow}
            </p>
            <h2 id={`${id}-title`} className={`mt-4 text-balance text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.04em] sm:text-[2.75rem] sm:leading-[1.08] ${t.title}`}>
              {title}
            </h2>
            {intro && <p className={`mt-4 text-pretty text-base leading-7 sm:text-lg sm:leading-8 ${t.intro}`}>{intro}</p>}
          </Reveal>
          {aside && <Reveal delay={0.1}>{aside}</Reveal>}
        </div>
        <div className="mt-10 sm:mt-14">{children}</div>
      </Container>
    </section>
  )
}
