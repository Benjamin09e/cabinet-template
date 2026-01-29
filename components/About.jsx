"use client"

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { AwardIcon, UsersIcon, CheckCircleIcon } from 'lucide-react';

const stats = [
  {
    icon: AwardIcon,
    value: '30+',
    label: "Années d'expérience",
  },
  {
    icon: UsersIcon,
    value: '500+',
    label: 'Dossiers traités',
  },
  {
    icon: CheckCircleIcon,
    value: '98%',
    label: 'Satisfaction client',
  },
];

const values = [
  'Rigueur et précision dans chaque dossier',
  'Confidentialité absolue',
  'Disponibilité et réactivité',
  'Approche personnalisée',
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-100px',
  });

  return (
    <section id="cabinet" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center"
        >
          {/* Left Content */}
          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            animate={
              isInView
                ? {
                    opacity: 1,
                    x: 0,
                  }
                : {
                    opacity: 0,
                    x: -40,
                  }
            }
            transition={{
              duration: 0.6,
            }}
          >
            <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
              Le Cabinet
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl xl:text-5xl text-navy mb-6 leading-tight">
              Une tradition d'excellence{' '}
              <span className="italic">depuis 1992</span>
            </h2>
            <div className="space-y-4 text-navy/70 leading-relaxed mb-8">
              <p>
                Fondé par Maître Jean-Pierre Dumont, notre cabinet s'est
                construit sur des valeurs d'intégrité, de compétence et de
                dévouement envers nos clients.
              </p>
              <p>
                Aujourd'hui, notre équipe de huit avocats associés et
                collaborateurs perpétue cette tradition d'excellence, alliant
                expertise juridique pointue et approche humaine de chaque
                situation.
              </p>
            </div>

            {/* Values */}
            <ul className="space-y-3">
              {values.map((value, index) => (
                <motion.li
                  key={index}
                  initial={{
                    opacity: 0,
                    x: -20,
                  }}
                  animate={
                    isInView
                      ? {
                          opacity: 1,
                          x: 0,
                        }
                      : {
                          opacity: 0,
                          x: -20,
                        }
                  }
                  transition={{
                    duration: 0.4,
                    delay: 0.3 + index * 0.1,
                  }}
                  className="flex items-center gap-3 text-navy/80"
                >
                  <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                  {value}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right Content - Stats */}
          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            animate={
              isInView
                ? {
                    opacity: 1,
                    x: 0,
                  }
                : {
                    opacity: 0,
                    x: 40,
                  }
            }
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
            className="relative"
          >
            {/* Decorative Background */}
            <div className="absolute inset-0 bg-navy -rotate-3 scale-105" />

            <div className="relative bg-navy p-10 lg:p-14">
              <div className="grid gap-10">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={stat.label}
                      initial={{
                        opacity: 0,
                        y: 20,
                      }}
                      animate={
                        isInView
                          ? {
                              opacity: 1,
                              y: 0,
                            }
                          : {
                              opacity: 0,
                              y: 20,
                            }
                      }
                      transition={{
                        duration: 0.4,
                        delay: 0.4 + index * 0.15,
                      }}
                      className="flex items-center gap-6"
                    >
                      <div className="w-14 h-14 flex items-center justify-center bg-gold/10 flex-shrink-0">
                        <Icon className="w-6 h-6 text-gold" />
                      </div>
                      <div>
                        <div className="font-serif text-4xl lg:text-5xl text-white mb-1">
                          {stat.value}
                        </div>
                        <div className="text-white/60 text-sm">
                          {stat.label}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Decorative Quote */}
              <div className="mt-12 pt-10 border-t border-white/10">
                <blockquote className="font-serif text-xl text-white/90 italic leading-relaxed">
                  "Le droit est l'art du bien et du juste."
                </blockquote>
                <cite className="text-white/50 text-sm mt-3 block not-italic">
                  — Ulpien, jurisconsulte romain
                </cite>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}