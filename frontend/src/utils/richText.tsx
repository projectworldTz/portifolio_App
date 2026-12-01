import type { ReactNode } from 'react'

/** Renders the lightweight `**bold**` markup used in project descriptions. */
export function renderInline(text: string | null | undefined): ReactNode {
  if (!text) return null
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="font-semibold text-neutral-950">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    ),
  )
}

/** Plain-text version (for meta descriptions, alt text, etc.). */
export function stripInline(text: string | null | undefined): string {
  return (text ?? '').replace(/\*\*([^*]+)\*\*/g, '$1')
}
