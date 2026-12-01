import Seo from '@/components/common/Seo'
import ContactSection from '@/components/cv/ContactSection'
import { PROFILE } from '@/content/profile'

export default function Contact() {
  return (
    <>
      <Seo title="Contact" description={`Contact ${PROFILE.name} by email, WhatsApp or the contact form about roles, software projects or training.`} />
      <div className="pt-6">
        <ContactSection standalone />
      </div>
    </>
  )
}
