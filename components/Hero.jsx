"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRightIcon, ScaleIcon } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-cream overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-0 w-1/2 h-full opacity-[0.03]">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                className="text-navy"
              />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-32 lg:py-40">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-navy/5 text-navy/70 text-sm mb-8 rounded-md"
          >
            <ScaleIcon className="w-4 h-4 text-gold" />
            <span>Cabinet d'avocats depuis 1992</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              delay: 0.1,
            }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-navy leading-[1.1] mb-6"
          >
            Excellence juridique{' '}
            <span className="italic text-gold">au service</span> de vos intérêts
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
            className="text-lg lg:text-xl text-navy/70 leading-relaxed mb-10 max-w-2xl"
          >
            Depuis plus de 30 ans, notre cabinet accompagne particuliers et
            entreprises avec rigueur, discrétion et un engagement sans faille
            pour la défense de vos droits.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              delay: 0.3,
            }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold text-navy font-medium hover:bg-gold-light transition-all duration-300 hover:shadow-lg group rounded-sm"
            >
              Prendre Rendez-vous
              <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
            <a
              href="#expertise"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-navy/20 text-navy font-medium hover:border-navy/40 hover:bg-white/50 transition-all duration-300 rounded-sm"
            >
              Nos Expertises
            </a>
          </motion.div>
        </div>

        {/* Decorative Line */}
        <motion.div
          initial={{
            scaleX: 0,
          }}
          animate={{
            scaleX: 1,
          }}
          transition={{
            duration: 1,
            delay: 0.5,
            ease: "easeOut"
          }}
          className="absolute bottom-20 left-6 lg:left-8 right-6 lg:right-8 h-px bg-gradient-to-r from-navy/20 via-gold/40 to-transparent origin-left"
        />

        {/* Scroll Indicator */}
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 1,
          }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-navy/50 text-sm mb-2">Découvrir</span>
          <div className="w-px h-12 bg-gradient-to-b from-gold/50 to-transparent" />
        </motion.div>
      </div>
    </section>
  )
}