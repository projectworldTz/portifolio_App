import Seo from '@/components/common/Seo'
import Hero from '@/components/home/Hero'
import AboutSection from '@/components/cv/AboutSection'
import ExperienceSection from '@/components/cv/ExperienceSection'
import SkillsSection from '@/components/cv/SkillsSection'
import ProjectsSection from '@/components/cv/ProjectsSection'
import ServicesSection from '@/components/cv/ServicesSection'
import ContactSection from '@/components/cv/ContactSection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import { useSectionViewTracking } from '@/hooks/useSiteTracking'
import { PROFILE } from '@/content/profile'

const TRACKED_SECTIONS = ['about', 'experience', 'education', 'skills', 'projects', 'services', 'contact']

const PERSON_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: PROFILE.name,
  jobTitle: PROFILE.titleParts.join(', '),
  email: `mailto:${PROFILE.email}`,
  telephone: PROFILE.phoneE164,
  url: PROFILE.portfolioUrl,
  sameAs: [PROFILE.githubUrl],
  address: { '@type': 'PostalAddress', addressLocality: 'Dar es Salaam', addressCountry: 'TZ' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Dar es Salaam' },
  knowsAbout: ['Software Development', 'Systems Analysis and Design', 'Laravel', 'PHP', 'MySQL', 'Business Process Automation', 'Power BI', 'Advanced Excel'],
}

export default function Home() {
  useSectionViewTracking(TRACKED_SECTIONS)

  return (
    <>
      <Seo
        title={`${PROFILE.name} — Software Developer & Systems Analyst`}
        rawTitle
        description={`${PROFILE.name} is a Software Developer, Systems Analyst and Business Technology Professional in Dar es Salaam, Tanzania, building business management systems, web applications and process automation.`}
        jsonLd={PERSON_SCHEMA}
      />
      <Hero />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <TestimonialsSection />
      <ServicesSection />
      <ContactSection />
    </>
  )
}
