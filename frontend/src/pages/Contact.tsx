import Seo from '@/components/common/Seo'
import ContactSection from '@/components/cv/ContactSection'

export default function Contact() {
  return (
    <>
      <Seo title="Contact" description="Contact ProjectWorldTZ in Dar es Salaam, Tanzania by email, WhatsApp or the contact form about software projects, business systems or technical training." />
      <div className="pt-6">
        <ContactSection standalone />
      </div>
    </>
  )
}
