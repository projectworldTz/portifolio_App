import type { ReactNode } from 'react'
import Container from '@/components/common/Container'
import { Reveal } from '@/components/motion/Reveal'

interface SectionProps {
  id: string
  index?: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  children: ReactNode
  tone?: 'plain' | 'muted'
  aside?: ReactNode
}

/**
 * Consistent section frame for the story-driven homepage: a numbered eyebrow,
 * a heading and optional intro (revealed on scroll), then the section content.
 */
export default function Section({ id, index, eyebrow, title, intro, children, tone = 'plain', aside }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-20 border-t border-neutral-900/[0.07] py-20 sm:py-28 ${tone === 'muted' ? 'bg-white/60' : ''}`}
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
              {index && <span className="text-indigo-600">{index}</span>}
              {index && <span aria-hidden className="h-px w-8 bg-neutral-300" />}
              {eyebrow}
            </p>
            <h2 id={`${id}-title`} className="mt-4 text-balance text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.04em] text-neutral-950 sm:text-[2.75rem] sm:leading-[1.08]">
              {title}
            </h2>
            {intro && <p className="mt-4 text-pretty text-base leading-7 text-neutral-600 sm:text-lg sm:leading-8">{intro}</p>}
          </Reveal>
          {aside && <Reveal delay={0.1}>{aside}</Reveal>}
        </div>
        <div className="mt-10 sm:mt-14">{children}</div>
      </Container>
    </section>
  )
}
