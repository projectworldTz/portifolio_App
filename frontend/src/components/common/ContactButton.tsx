import type { ReactNode } from 'react'
import Button from '@/components/ui/Button'
import { useSiteData } from '@/contexts/SiteDataContext'
import { getWhatsAppUrl } from '@/utils/whatsapp'
import { trackEvent } from '@/services/analytics'

interface ContactButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
}

/** Opens a WhatsApp chat (fastest channel) and records the click. */
export default function ContactButton({ children, variant = 'primary', className = '' }: ContactButtonProps) {
  const { settings, socialLinks } = useSiteData()
  const whatsappUrl = getWhatsAppUrl(socialLinks, settings)

  return (
    <span className="contents" onClickCapture={() => trackEvent('whatsapp_click', 'contact-button')}>
      <Button href={whatsappUrl} variant={variant} className={className}>{children}</Button>
    </span>
  )
}
