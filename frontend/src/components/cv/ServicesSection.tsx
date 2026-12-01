import { motion } from 'framer-motion'
import {
  FaCode,
  FaBuilding,
  FaGlobe,
  FaDiagramProject,
  FaDatabase,
  FaGears,
  FaComments,
  FaChalkboardUser,
} from 'react-icons/fa6'
import type { IconType } from 'react-icons'
import Section from '@/components/cv/Section'
import { SERVICES } from '@/content/profile'

const ICONS: IconType[] = [FaCode, FaBuilding, FaGlobe, FaDiagramProject, FaDatabase, FaGears, FaComments, FaChalkboardUser]

export default function ServicesSection() {
  return (
    <Section
      id="services"
      index="05"
      eyebrow="Services"
      title="How I can help your organisation."
      intro="From analysing how work is done today to delivering, deploying and supporting the software that improves it."
    >
      <ul className="grid overflow-hidden rounded-2xl border border-neutral-900/[0.08] bg-neutral-900/[0.08] sm:grid-cols-2 lg:grid-cols-4" style={{ gap: '1px' }}>
        {SERVICES.map((service, index) => {
          const Icon = ICONS[index] ?? FaCode
          return (
            <motion.li
              key={service.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
              className="group bg-white p-6 transition-colors hover:bg-neutral-50"
            >
              <Icon size={18} className="text-neutral-400 transition-colors group-hover:text-indigo-600" />
              <h3 className="mt-5 font-semibold tracking-[-0.01em] text-neutral-950">{service.title}</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-600">{service.description}</p>
            </motion.li>
          )
        })}
      </ul>
    </Section>
  )
}
