"use client"

import React from 'react'
import { ScaleIcon, MailIcon, PhoneIcon, MapPinIcon } from 'lucide-react'

const footerLinks = {
  expertise: [
    { label: 'Droit des Affaires', href: '#expertise' },
    { label: 'Contentieux', href: '#expertise' },
    { label: 'Droit Immobilier', href: '#expertise' },
    { label: 'Droit de la Famille', href: '#expertise' },
    { label: 'Droit Pénal', href: '#expertise' },
    { label: 'Droit du Travail', href: '#expertise' },
  ],
  cabinet: [
    { label: 'Notre Histoire', href: '#cabinet' },
    { label: 'Notre Équipe', href: '#cabinet' },
    { label: 'Nos Valeurs', href: '#cabinet' },
    { label: 'Témoignages', href: '#temoignages' },
  ],
  contact: [
    { icon: MapPinIcon, text: '42 Avenue Montaigne, 75008 Paris' },
    { icon: PhoneIcon, text: '+33 1 42 56 78 90' },
    { icon: MailIcon, text: 'contact@dumont-avocats.fr' },
  ],
  legal: [
    { label: 'Mentions Légales', href: '#' },
    { label: 'Politique de Confidentialité', href: '#' },
    { label: 'CGU', href: '#' },
    { label: 'Plan du site', href: '#' },
  ],
}

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-navy text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-gold/20 to-transparent"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 flex items-center justify-center bg-gold/10 rounded-lg">
                <ScaleIcon className="w-6 h-6 text-gold" />
              </div>
              <div>
                <div className="font-serif text-2xl font-semibold tracking-wide">
                  DUMONT
                </div>
                <div className="text-xs tracking-[0.3em] text-white/50 -mt-1">
                  & ASSOCIÉS
                </div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-lg">
              Cabinet d'avocats parisien depuis 1992. Excellence juridique et
              accompagnement personnalisé au service de vos intérêts.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              {footerLinks.contact.map((item, index) => {
                const Icon = item.icon
                return (
                  <div key={index} className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-gold" />
                    <span className="text-white/70 text-sm">{item.text}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Expertise Links */}
          <div>
            <h4 className="font-medium text-sm tracking-wider uppercase mb-6 text-gold">
              Expertise
            </h4>
            <ul className="space-y-3">
              {footerLinks.expertise.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/70 text-sm hover:text-gold hover:pl-2 transition-all duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-gold/0 group-hover:bg-gold rounded-full transition-all duration-200"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Cabinet Links */}
          <div>
            <h4 className="font-medium text-sm tracking-wider uppercase mb-6 text-gold">
              Le Cabinet
            </h4>
            <ul className="space-y-3">
              {footerLinks.cabinet.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/70 text-sm hover:text-gold hover:pl-2 transition-all duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-gold/0 group-hover:bg-gold rounded-full transition-all duration-200"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-medium text-sm tracking-wider uppercase mb-6 text-gold">
              Informations
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/70 text-sm hover:text-gold hover:pl-2 transition-all duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-gold/0 group-hover:bg-gold rounded-full transition-all duration-200"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

        {/* Bottom Bar */}
        <div className="py-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-center sm:text-left">
            <p className="text-white/40 text-sm">
              © {currentYear} Dumont & Associés. Tous droits réservés.
            </p>
            <p className="text-white/40 text-xs mt-1">
              SIRET: 123 456 789 00012 • RCS Paris B 123 456 789
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <span className="text-white/40 text-sm">Barreau de Paris</span>
            <span className="text-white/40 text-sm">CARPA</span>
            <span className="text-white/40 text-sm">Honneur • Dignité • Dévouement</span>
          </div>
        </div>

        {/* Social Media (optionnel) */}
        <div className="pb-6 pt-4 border-t border-white/5">
          <div className="flex justify-center gap-6">
            <a href="#" className="text-white/40 hover:text-gold transition-colors duration-200">
              <span className="text-sm">LinkedIn</span>
            </a>
            <a href="#" className="text-white/40 hover:text-gold transition-colors duration-200">
              <span className="text-sm">Twitter</span>
            </a>
            <a href="#" className="text-white/40 hover:text-gold transition-colors duration-200">
              <span className="text-sm">Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}