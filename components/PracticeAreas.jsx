"use client"

import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import {
  BriefcaseIcon,
  GavelIcon,
  BuildingIcon,
  UsersIcon,
  ShieldIcon,
  FileTextIcon,
} from 'lucide-react'

const practiceAreas = [
  {
    icon: BriefcaseIcon,
    title: 'Droit des Affaires',
    description:
      "Conseil et contentieux en droit commercial, fusions-acquisitions, et restructurations d'entreprises.",
  },
  {
    icon: GavelIcon,
    title: 'Contentieux',
    description:
      'Représentation devant toutes les juridictions civiles, commerciales et administratives.',
  },
  {
    icon: BuildingIcon,
    title: 'Droit Immobilier',
    description:
      'Transactions immobilières, baux commerciaux, copropriété et construction.',
  },
  {
    icon: UsersIcon,
    title: 'Droit de la Famille',
    description:
      'Divorce, succession, régimes matrimoniaux et protection des mineurs.',
  },
  {
    icon: ShieldIcon,
    title: 'Droit Pénal',
    description:
      'Défense pénale, droit pénal des affaires et assistance aux victimes.',
  },
  {
    icon: FileTextIcon,
    title: 'Droit du Travail',
    description:
      "Conseil employeurs et salariés, contentieux prud'homal et négociations collectives.",
  },
]

function PracticeCard({ area, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: true,
    margin: '-100px',
  })

  const Icon = area.icon

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        y: 40,
      }}
      animate={
        isInView
          ? {
              opacity: 1,
              y: 0,
            }
          : {
              opacity: 0,
              y: 40,
            }
      }
      transition={{
        duration: 0.5,
        delay: index * 0.1,
      }}
      className="group relative bg-white p-8 lg:p-10 border border-navy/5 hover:border-gold/30 transition-colors duration-300"
    >
      {/* Icon */}
      <div className="w-12 h-12 flex items-center justify-center bg-cream mb-6">
        <Icon className="w-6 h-6 text-gold" />
      </div>

      {/* Content */}
      <h3 className="font-serif text-xl lg:text-2xl text-navy mb-3">
        {area.title}
      </h3>
      <p className="text-navy/60 leading-relaxed">{area.description}</p>

      {/* Hover Accent */}
      <div className="absolute bottom-0 left-0 w-0 h-1 bg-gold group-hover:w-full transition-all duration-500" />
    </motion.div>
  )
}

export default function PracticeAreas() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, {
    once: true,
    margin: '-100px',
  })

  return (
    <section id="expertise" className="py-24 lg:py-32 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={
            isHeaderInView
              ? {
                  opacity: 1,
                  y: 0,
                }
              : {
                  opacity: 0,
                  y: 30,
                }
          }
          transition={{
            duration: 0.6,
          }}
          className="max-w-2xl mb-16"
        >
          <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
            Nos Domaines
          </span>
          <h2 className="font-serif text-3xl lg:text-4xl xl:text-5xl text-navy mb-6">
            Nos Domaines d'Expertise
          </h2>
          <p className="text-navy/60 text-lg leading-relaxed">
            Une équipe pluridisciplinaire à votre service pour répondre à
            l'ensemble de vos besoins juridiques avec précision et efficacité.
          </p>
        </motion.div>

        {/* Practice Areas Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practiceAreas.map((area, index) => (
            <PracticeCard key={area.title} area={area} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}