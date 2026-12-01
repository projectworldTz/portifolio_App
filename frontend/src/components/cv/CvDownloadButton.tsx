import { FaArrowDown } from 'react-icons/fa6'
import { PROFILE } from '@/content/profile'
import { trackEvent } from '@/services/analytics'

interface CvDownloadButtonProps {
  variant?: 'primary' | 'secondary' | 'compact'
  label?: string
  className?: string
  source?: string
}

const VARIANTS = {
  primary:
    'bg-neutral-950 px-6 py-3 text-white shadow-[0_10px_30px_-10px_rgba(15,23,42,.55)] hover:bg-indigo-600',
  secondary:
    'border border-neutral-900/10 bg-white px-6 py-3 text-neutral-900 shadow-[0_1px_2px_rgba(15,23,42,.05)] hover:border-neutral-900/25',
  compact: 'bg-neutral-950 py-2.5 pl-4 pr-3 text-white hover:bg-indigo-600',
}

/** Direct PDF download of the CV, with analytics tracking. */
export default function CvDownloadButton({ variant = 'primary', label = 'Download CV', className = '', source }: CvDownloadButtonProps) {
  return (
    <a
      href={PROFILE.cvPdfUrl}
      download={PROFILE.cvPdfFileName}
      onClick={() => trackEvent('cv_download', source)}
      className={`group inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${VARIANTS[variant]} ${className}`}
    >
      {label}
      <FaArrowDown size={11} className="transition-transform duration-300 group-hover:translate-y-0.5" />
    </a>
  )
}
