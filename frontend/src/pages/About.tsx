import Seo from '@/components/common/Seo'
import PageHeader from '@/components/common/PageHeader'
import AboutSection from '@/components/cv/AboutSection'
import ExperienceSection from '@/components/cv/ExperienceSection'
import SkillsSection from '@/components/cv/SkillsSection'
import CvDownloadButton from '@/components/cv/CvDownloadButton'
import { PROFILE, SUMMARY } from '@/content/profile'

export default function About() {
  return (
    <>
      <Seo
        title={`About ${PROFILE.name}, Software Developer`}
        type="profile"
        description={`${PROFILE.name}, founder of ProjectWorldTZ: software developer and systems analyst in Dar es Salaam, Tanzania. Experience, education and skills.`}
      />
      <PageHeader eyebrow="About" title={PROFILE.name} description={SUMMARY[0]}>
        <p className="mt-3 text-sm font-medium text-neutral-500">{PROFILE.title}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <CvDownloadButton source="about-page" />
          <a href="/cv" className="inline-flex items-center rounded-full border border-neutral-900/10 bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition-colors hover:border-neutral-900/25">
            View printable CV
          </a>
        </div>
      </PageHeader>
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
    </>
  )
}
