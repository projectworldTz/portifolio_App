import type { Setting, SocialLink } from '@/types'
import { PROFILE } from '@/content/profile'

export function getWhatsAppUrl(socialLinks: SocialLink[], settings: Setting | null): string {
  const whatsappLink = socialLinks.find((link) => link.platform.trim().toLowerCase() === 'whatsapp')
  if (whatsappLink) return whatsappLink.url

  const phone = settings?.phone?.replace(/\D/g, '')
  if (phone && phone.length >= 11) return `https://wa.me/${phone}`

  return PROFILE.whatsappUrl
}
