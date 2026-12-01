interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  center?: boolean
}

export default function SectionHeading({ eyebrow, title, description, center = false }: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p className={`inline-flex items-center gap-2 rounded-full border border-neutral-900/10 bg-white/70 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-neutral-600 backdrop-blur ${center ? 'mx-auto' : ''}`}>
          <span className="eyebrow-dot h-1.5 w-1.5 rounded-full bg-indigo-500" />
          {eyebrow}
        </p>
      )}
      <h2 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.045em] text-neutral-950 sm:text-5xl sm:leading-[1.05]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-pretty text-base leading-7 text-neutral-600 sm:text-lg sm:leading-8">{description}</p>
      )}
    </div>
  )
}
