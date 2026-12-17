import { motion } from 'framer-motion'
import { FaCheck } from 'react-icons/fa6'
import Seo from '@/components/common/Seo'
import Container from '@/components/common/Container'
import PageHeader from '@/components/common/PageHeader'
import ContactButton from '@/components/common/ContactButton'
import ServicesSection from '@/components/cv/ServicesSection'
import Skeleton from '@/components/ui/Skeleton'
import { useFetch } from '@/hooks/useFetch'
import { listServices } from '@/services/serviceCatalog'
import { PROFILE, SERVICES } from '@/content/profile'

/** Strips stray leading punctuation some entries were saved with (e.g. ".Fits your business"). */
const cleanBenefit = (text: string) => text.replace(/^[\s.\-•]+/, '')

export default function Services() {
  const { data: services, isLoading } = useFetch(listServices, [])

  return (
    <>
      <Seo
        title="Software Development & Business Systems Services in Tanzania"
        description="ProjectWorldTZ offers custom software development, business management systems, web applications, systems analysis, database design, process automation, consultation and technical training in Tanzania."
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: SERVICES.map((service, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Service',
              name: service.title,
              description: service.description,
              provider: { '@type': 'Organization', name: 'ProjectWorldTZ', url: PROFILE.portfolioUrl },
              areaServed: { '@type': 'Country', name: 'Tanzania' },
            },
          })),
        }}
      />
      <PageHeader
        eyebrow="Services"
        title="Practical software and technology services."
        description="Professional capabilities for organisations that want to simplify operations, improve reporting and make better use of technology."
      />
      <ServicesSection />

      {(isLoading || (services && services.length > 0)) && (
        <section aria-labelledby="packages-title" className="border-t border-neutral-900/[0.07] py-20 sm:py-24">
          <Container>
            <h2 id="packages-title" className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">Service details</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {isLoading
                ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-64" />)
                : services?.map((service, index) => (
                    <motion.article
                      key={service.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.4, delay: index * 0.04 }}
                      className="flex flex-col rounded-2xl border border-neutral-900/[0.08] bg-white p-6"
                    >
                      <h3 className="text-lg font-semibold tracking-[-0.02em] text-neutral-950">{service.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-neutral-600">{service.description}</p>
                      {service.benefits && service.benefits.length > 0 && (
                        <ul className="mt-5 space-y-2">
                          {service.benefits.map((benefit) => (
                            <li key={benefit} className="flex items-start gap-2.5 text-sm text-neutral-700">
                              <FaCheck size={11} className="mt-1 shrink-0 text-indigo-600" />
                              {cleanBenefit(benefit)}
                            </li>
                          ))}
                        </ul>
                      )}
                      <div className="flex-1" />
                      <ContactButton variant="secondary" className="mt-6 w-full">Discuss this service</ContactButton>
                    </motion.article>
                  ))}
            </div>
          </Container>
        </section>
      )}
    </>
  )
}
