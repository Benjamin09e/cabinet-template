"use client"

import React, { useEffect, useState } from 'react'
import { MenuIcon, XIcon, PhoneIcon } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  {
    label: 'Expertise',
    href: '#expertise',
  },
  {
    label: 'Le Cabinet',
    href: '#cabinet',
  },
  {
    label: 'Témoignages',
    href: '#temoignages',
  },
  {
    label: 'Contact',
    href: '#contact',
  },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-cream/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <a
            href="#"
            className="flex flex-col transition-all duration-300 hover:opacity-80"
          >
            <span className="font-serif text-xl lg:text-2xl font-semibold text-navy tracking-wide">
              DUMONT
            </span>
            <span className="text-[10px] lg:text-xs tracking-[0.3em] text-navy/70 -mt-1">
              & ASSOCIÉS
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-navy/80 hover:text-navy transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-navy text-sm font-medium hover:bg-gold-light transition-all duration-300 hover:shadow-md rounded-sm"
            >
              <PhoneIcon className="w-4 h-4" />
              Consultation Gratuite
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-navy hover:text-navy/70 transition-colors duration-200"
            aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {isMobileMenuOpen ? (
              <XIcon className="w-6 h-6" />
            ) : (
              <MenuIcon className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: 'auto',
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            transition={{
              duration: 0.3,
              ease: 'easeInOut',
            }}
            className="lg:hidden bg-cream border-t border-navy/10 overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-medium text-navy/80 hover:text-navy py-3 px-2 transition-colors duration-200 hover:bg-white/50 rounded"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gold text-navy text-sm font-medium mt-2 hover:bg-gold-light transition-all duration-300 hover:shadow-md rounded-sm"
              >
                <PhoneIcon className="w-4 h-4" />
                Consultation Gratuite
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}