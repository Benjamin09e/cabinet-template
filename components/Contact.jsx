"use client"

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import {
    MapPinIcon,
    PhoneIcon,
    MailIcon,
    ClockIcon,
    SendIcon,
    CheckCircleIcon,
} from 'lucide-react';

const caseTypes = [
    'Droit des Affaires',
    'Contentieux',
    'Droit Immobilier',
    'Droit de la Famille',
    'Droit Pénal',
    'Droit du Travail',
    'Autre',
];

const contactInfo = [
    {
        icon: MapPinIcon,
        label: 'Adresse',
        value: '42 Avenue Montaigne\n75008 Paris, France',
    },
    {
        icon: PhoneIcon,
        label: 'Téléphone',
        value: '+33 1 42 56 78 90',
    },
    {
        icon: MailIcon,
        label: 'Email',
        value: 'contact@dumont-avocats.fr',
    },
    {
        icon: ClockIcon,
        label: 'Horaires',
        value: 'Lun - Ven: 9h00 - 19h00',
    },
];

export default function Contact() {
    const ref = useRef(null);
    const isInView = useInView(ref, {
        once: true,
        margin: '-100px',
    });

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        caseType: '',
        message: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Le nom est requis';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'L\'email est requis';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'L\'email n\'est pas valide';
        }

        if (!formData.caseType) {
            newErrors.caseType = 'Veuillez sélectionner un type de dossier';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Le message est requis';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        try {
            // Simuler un appel API
            await new Promise(resolve => setTimeout(resolve, 1500));

            console.log('Form submitted:', formData);
            setIsSubmitted(true);

            // Réinitialiser le formulaire après 3 secondes
            setTimeout(() => {
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    caseType: '',
                    message: '',
                });
                setIsSubmitted(false);
            }, 3000);

        } catch (error) {
            console.error('Erreur lors de l\'envoi:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        // Effacer l'erreur quand l'utilisateur commence à taper
        if (errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: '',
            }));
        }
    };

    return (
        <section id="contact" className="py-24 lg:py-32 bg-cream">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div ref={ref} className="grid lg:grid-cols-2 gap-16 lg:gap-24">
                    {/* Form */}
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
                            Contact
                        </span>
                        <h2 className="font-serif text-3xl lg:text-4xl xl:text-5xl text-navy mb-6">
                            Prenez Rendez-vous
                        </h2>
                        <p className="text-navy/60 text-lg leading-relaxed mb-10">
                            Première consultation gratuite et sans engagement. Exposez-nous
                            votre situation, nous vous répondrons sous 24h.
                        </p>

                        {isSubmitted ? (
                            <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
                                <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
                                <h3 className="font-serif text-2xl text-navy mb-2">
                                    Demande envoyée avec succès !
                                </h3>
                                <p className="text-navy/60 mb-4">
                                    Nous vous contacterons dans les plus brefs délais.
                                </p>
                                <p className="text-sm text-navy/40">
                                    Redirection dans 3 secondes...
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div>
                                        <label
                                            htmlFor="name"
                                            className="block text-sm font-medium text-navy mb-2"
                                        >
                                            Nom complet
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className={`w-full px-4 py-3 bg-white border ${errors.name ? 'border-red-300' : 'border-navy/10'
                                                } text-navy placeholder-navy/40 focus:outline-none focus:border-gold transition-colors rounded`}
                                            placeholder="Jean Dupont"
                                        />
                                        {errors.name && (
                                            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block text-sm font-medium text-navy mb-2"
                                        >
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className={`w-full px-4 py-3 bg-white border ${errors.email ? 'border-red-300' : 'border-navy/10'
                                                } text-navy placeholder-navy/40 focus:outline-none focus:border-gold transition-colors rounded`}
                                            placeholder="jean@exemple.fr"
                                        />
                                        {errors.email && (
                                            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div>
                                        <label
                                            htmlFor="phone"
                                            className="block text-sm font-medium text-navy mb-2"
                                        >
                                            Téléphone
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 bg-white border border-navy/10 text-navy placeholder-navy/40 focus:outline-none focus:border-gold transition-colors rounded"
                                            placeholder="+33 6 12 34 56 78"
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="caseType"
                                            className="block text-sm font-medium text-navy mb-2"
                                        >
                                            Type de dossier
                                        </label>
                                        <select
                                            id="caseType"
                                            name="caseType"
                                            value={formData.caseType}
                                            onChange={handleChange}
                                            className={`w-full px-4 py-3 bg-white border ${errors.caseType ? 'border-red-300' : 'border-navy/10'
                                                } text-navy focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer rounded`}
                                        >
                                            <option value="">Sélectionnez...</option>
                                            {caseTypes.map((type) => (
                                                <option key={type} value={type}>
                                                    {type}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.caseType && (
                                            <p className="text-red-500 text-sm mt-1">{errors.caseType}</p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="message"
                                        className="block text-sm font-medium text-navy mb-2"
                                    >
                                        Votre message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={5}
                                        className={`w-full px-4 py-3 bg-white border ${errors.message ? 'border-red-300' : 'border-navy/10'
                                            } text-navy placeholder-navy/40 focus:outline-none focus:border-gold transition-colors resize-none rounded`}
                                        placeholder="Décrivez brièvement votre situation..."
                                    />
                                    {errors.message && (
                                        <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 font-medium transition-colors group rounded ${isSubmitting
                                            ? 'bg-gold/70 cursor-not-allowed'
                                            : 'bg-gold hover:bg-gold-light'
                                        } text-navy`}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-navy border-t-transparent rounded-full animate-spin" />
                                            Envoi en cours...
                                        </>
                                    ) : (
                                        <>
                                            Envoyer ma demande
                                            <SendIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </motion.div>

                    {/* Contact Info */}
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
                        className="lg:pl-12"
                    >
                        <div className="bg-navy p-10 lg:p-12 h-full rounded-lg shadow-xl">
                            <h3 className="font-serif text-2xl text-white mb-8">
                                Nos Coordonnées
                            </h3>

                            <div className="space-y-8">
                                {contactInfo.map((info, index) => {
                                    const Icon = info.icon;
                                    return (
                                        <motion.div
                                            key={info.label}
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
                                                delay: 0.4 + index * 0.1,
                                            }}
                                            className="flex gap-4 group/item"
                                        >
                                            <div className="w-12 h-12 flex items-center justify-center bg-gold/10 flex-shrink-0 rounded-lg group-hover/item:bg-gold/20 transition-colors">
                                                <Icon className="w-6 h-6 text-gold group-hover/item:scale-110 transition-transform" />
                                            </div>
                                            <div>
                                                <div className="text-white/50 text-sm mb-1">
                                                    {info.label}
                                                </div>
                                                <div className="text-white whitespace-pre-line group-hover/item:text-gold-light transition-colors">
                                                    {info.value}
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            {/* Map Placeholder */}
                            <div className="mt-10 pt-10 border-t border-white/10">
                                <div className="aspect-video bg-navy-light rounded-lg overflow-hidden flex items-center justify-center">
                                    <div className="text-center">
                                        <MapPinIcon className="w-12 h-12 text-gold/40 mx-auto mb-2" />
                                        <span className="text-white/40 text-sm">
                                            42 Avenue Montaigne, Paris
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}