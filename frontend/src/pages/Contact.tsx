import seoRoutes from '@/content/seo-routes.json'
import Seo from '@/components/common/Seo'
import ContactSection from '@/components/cv/ContactSection'

export default function Contact() {
  return (
    <>
      <Seo title={seoRoutes['/contact'].title} description={seoRoutes['/contact'].description} />
      <div className="pt-6">
        <ContactSection standalone />
      </div>
    </>
  )
}
