
"use client"

import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { QuoteIcon, StarIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'

const testimonials = [
  {
    quote:
      'Le cabinet Dumont a su défendre mes intérêts avec une détermination et une expertise remarquables. Leur accompagnement tout au long de la procédure a été exemplaire.',
    name: 'Marie-Claire Lefebvre',
    role: "Dirigeante d'entreprise",
    caseType: 'Droit des Affaires',
    rating: 5,
  },
  {
    quote:
      "Dans une situation familiale complexe, Maître Dumont a fait preuve d'une grande humanité tout en restant d'une efficacité redoutable. Je les recommande sans réserve.",
    name: 'Philippe Martin',
    role: 'Particulier',
    caseType: 'Droit de la Famille',
    rating: 5,
  },
  {
    quote:
      "Professionnalisme, réactivité et résultats. Notre entreprise fait confiance au cabinet Dumont depuis plus de 15 ans pour l'ensemble de nos affaires juridiques.",
    name: 'Sophie Renard',
    role: 'Directrice Juridique',
    caseType: 'Contentieux Commercial',
    rating: 5,
  },
  {
    quote:
      "Une équipe d'avocats exceptionnelle qui a su obtenir gain de cause dans un dossier particulièrement complexe. Leur maîtrise du droit est impressionnante.",
    name: 'Thomas Bernard',
    role: 'Entrepreneur',
    caseType: 'Droit Immobilier',
    rating: 5,
  },
  {
    quote:
      'Support incomparable lors de mon divorce. Professionnalisme, discrétion et résultats au rendez-vous. Un grand merci pour votre accompagnement.',
    name: 'Caroline Dubois',
    role: 'Cadre supérieur',
    caseType: 'Droit de la Famille',
    rating: 5,
  },
  {
    quote:
      "Le cabinet a su gérer notre litige commercial avec brio. Leur stratégie juridique a permis d'aboutir à un accord favorable en un temps record.",
    name: 'Antoine Morel',
    role: 'CEO Tech Startup',
    caseType: 'Droit des Affaires',
    rating: 5,
  },
]

function TestimonialCard({ testimonial, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: true,
    margin: '-100px',
  })

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        y: 40,
        scale: 0.95,
      }}
      animate={
        isInView
          ? {
              opacity: 1,
              y: 0,
              scale: 1,
            }
          : {
              opacity: 0,
              y: 40,
              scale: 0.95,
            }
      }
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: "easeOut"
      }}
      className="group relative bg-white p-8 lg:p-10 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] border border-navy/5"
    >
      <div className="relative mb-6">
        <QuoteIcon className="w-12 h-12 text-gold/20 absolute -top-2 -left-2" />
        <QuoteIcon className="w-10 h-10 text-gold relative z-10" />
        
        <div className="flex gap-1 mt-4">
          {[...Array(5)].map((_, i) => (
            <StarIcon
              key={i}
              className="w-4 h-4 fill-gold text-gold"
              fill={i < (testimonial.rating || 5) ? '#b8860b' : 'none'}
            />
          ))}
        </div>
      </div>

      <blockquote className="font-serif text-lg lg:text-xl text-navy leading-relaxed mb-8 italic relative">
        <span className="absolute -top-4 -left-4 text-6xl text-gold/10 font-serif">"</span>
        {testimonial.quote}
        <span className="absolute -bottom-8 -right-4 text-6xl text-gold/10 font-serif">"</span>
      </blockquote>

      <div className="flex items-center justify-between pt-6 border-t border-navy/10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold font-semibold">
            {testimonial.name.charAt(0)}
          </div>
          <div>
            <div className="font-semibold text-navy">{testimonial.name}</div>
            <div className="text-navy/60 text-sm">{testimonial.role}</div>
          </div>
        </div>
        
        <div className="text-xs text-gold font-semibold tracking-wider uppercase px-3 py-1.5 bg-gold/10 rounded-full">
          {testimonial.caseType}
        </div>
      </div>

      <div className="absolute top-0 right-0 w-24 h-24 opacity-0 group-hover:opacity-10 transition-opacity duration-500">
        <svg viewBox="0 0 96 96" className="w-full h-full text-gold">
          <path
            d="M96 0L0 96"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>
      
      <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-gold/30 rounded-tl-xl" />
      <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-gold/30 rounded-br-xl" />
    </motion.div>
  )
}

export default function Testimonials() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, {
    once: true,
    margin: '-100px',
  })

  const [activeSlide, setActiveSlide] = useState(0)
  const itemsPerView = 3

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % Math.ceil(testimonials.length / itemsPerView))
  }

  const prevSlide = () => {
    setActiveSlide((prev) => 
      prev === 0 ? Math.ceil(testimonials.length / itemsPerView) - 1 : prev - 1
    )
  }

  return (
    <section id="temoignages" className="py-24 lg:py-32 bg-gradient-to-b from-cream to-white relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 opacity-5">
          <QuoteIcon className="w-96 h-96 text-navy" />
        </div>
        <div className="absolute -bottom-24 -right-24 opacity-5">
          <QuoteIcon className="w-96 h-96 text-navy" />
        </div>
        
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-navy/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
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
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 text-gold text-sm font-semibold tracking-wider uppercase mb-4 px-4 py-2 bg-gold/10 rounded-full">
            <span className="w-2 h-2 bg-gold rounded-full animate-pulse"></span>
            Témoignages
          </div>
          
          <h2 className="font-serif text-3xl lg:text-4xl xl:text-5xl text-navy mb-6">
            La{' '}
            <span className="relative">
              Confiance de Nos Clients
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-gold to-transparent"></span>
            </span>
          </h2>
          
          <p className="text-navy/60 text-lg leading-relaxed">
            Découvrez les retours de ceux qui nous ont fait confiance pour la
            défense de leurs intérêts. Notre réputation se construit sur la satisfaction
            et les résultats obtenus pour nos clients.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 lg:mb-16"
        >
          <div className="bg-white/80 backdrop-blur-sm border border-navy/10 rounded-2xl p-8 shadow-lg">
            <div className="flex flex-wrap justify-center gap-8 lg:gap-16">
              {[
                { value: '4.9/5', label: 'Note moyenne' },
                { value: '500+', label: 'Clients satisfaits' },
                { value: '98%', label: 'Taux de réussite' },
                { value: '15 ans', label: "Durée moyenne d'accompagnement" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="font-serif text-3xl lg:text-4xl text-gold mb-2">{stat.value}</div>
                  <div className="text-sm text-navy/60 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.name}
                testimonial={testimonial}
                index={index}
              />
            ))}
          </div>

          <div className="lg:hidden relative overflow-hidden">
            <motion.div
              className="flex"
              animate={{ x: `-${activeSlide * 100}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={testimonial.name} className="w-full flex-shrink-0 px-2">
                  <TestimonialCard testimonial={testimonial} index={index} />
                </div>
              ))}
            </motion.div>
            
            <div className="flex justify-center gap-2 mt-8">
              <button
                onClick={prevSlide}
                className="p-2 rounded-full bg-white border border-navy/10 hover:bg-gold/10 transition-colors"
              >
                <ChevronLeftIcon className="w-5 h-5 text-navy" />
              </button>
              <div className="flex items-center gap-2">
                {[...Array(Math.ceil(testimonials.length))].map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      activeSlide === index ? 'bg-gold w-6' : 'bg-navy/20'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={nextSlide}
                className="p-2 rounded-full bg-white border border-navy/10 hover:bg-gold/10 transition-colors"
              >
                <ChevronRightIcon className="w-5 h-5 text-navy" />
              </button>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 pt-12 border-t border-navy/10"
        >
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
            <div className="text-center">
              <div className="text-2xl font-serif text-navy mb-2">Barreau de Paris</div>
              <div className="text-sm text-navy/60">Membre actif depuis 1992</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-serif text-navy mb-2">CARPA</div>
              <div className="text-sm text-navy/60">Avocats spécialisés</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-serif text-navy mb-2">ISO 9001</div>
              <div className="text-sm text-navy/60">Qualité certifiée</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-gold/5 to-gold/10 border border-gold/20 rounded-2xl p-8 lg:p-12">
            <h3 className="font-serif text-2xl lg:text-3xl text-navy mb-4">
              Rejoignez nos clients satisfaits
            </h3>
            <p className="text-navy/60 mb-8 max-w-2xl mx-auto">
              Prenez rendez-vous pour une première consultation gratuite et découvrez
              comment nous pouvons vous accompagner dans la défense de vos intérêts.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold text-navy font-semibold hover:bg-gold-light transition-all duration-300 hover:shadow-xl rounded-lg hover:scale-105 active:scale-95"
            >
              Demander un rendez-vous
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}