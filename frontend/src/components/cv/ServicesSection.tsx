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
import { Stagger, StaggerItem } from '@/components/motion/Reveal'
import { SERVICES } from '@/content/profile'

const ICONS: IconType[] = [FaCode, FaBuilding, FaGlobe, FaDiagramProject, FaDatabase, FaGears, FaComments, FaChalkboardUser]

/** Chapter 7: services offered. */
export default function ServicesSection() {
  return (
    <Section
      id="services"
      index="05"
      eyebrow="Services"
      title="How I can help your organisation."
      intro="From analysing how work is done today to delivering, deploying and supporting the software that improves it."
    >
      <Stagger as="ul" className="grid gap-px overflow-hidden rounded-2xl border border-neutral-900/[0.08] bg-neutral-900/[0.08] sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service, index) => {
          const Icon = ICONS[index] ?? FaCode
          return (
            <StaggerItem as="li" key={service.title} className="group bg-white p-6 transition-colors duration-300 hover:bg-neutral-50">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-900/[0.04] text-neutral-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-indigo-50 group-hover:text-indigo-600">
                <Icon size={16} />
              </span>
              <h3 className="mt-5 font-semibold tracking-[-0.01em] text-neutral-950">{service.title}</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-600">{service.description}</p>
            </StaggerItem>
          )
        })}
      </Stagger>
    </Section>
  )
}
