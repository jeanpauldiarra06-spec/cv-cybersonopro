import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowDown,
  Award,
  Briefcase,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  Sparkles,
  X,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const CV_FILE_URL = './CV-Jean-Paul-Diarra.pdf'
const HERO_TEXTURE_URL =
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=2000&q=80'

const NAV_LINKS = [
  { label: 'À propos', href: '#a-propos' },
  { label: 'Expérience', href: '#experience' },
  { label: 'Compétences', href: '#competences' },
  { label: 'Formation', href: '#formation' },
  { label: 'Contact', href: '#contact' },
]

const HERO_STATS = [
  { value: '10+ ans d’expérience', label: 'Leadership' },
  { value: '3+ projets numériques', label: 'Digital' },
  { value: 'Kati, Mali', label: 'Base' },
]

const EXPERIENCES = [
  {
    period: 'Depuis juin 2016',
    role: 'Gérant / Dirigeant',
    company: 'Cyber Sono SARL — Kati, Mali',
    description:
      'Création, développement et direction d’une entreprise multi-secteurs : informatique, formation professionnelle, infographie, audiovisuel, sonorisation et solutions numériques. Pilotage de Cyber Sono VOD, Cyber Sono School et Cyber Platform (ERP).',
    badge: 'Direction & Innovation',
  },
  {
    period: '05 mars 2023 – 31 mars 2024',
    role: 'Téléconseiller Orange Mali',
    company: 'IADL-MALI / CALL ME Mali',
    description:
      'Traitement des appels entrants et sortants, écoute et analyse des besoins clients, résolution des réclamations et suivi des litiges. Accompagnement personnalisé sur les offres et services Orange Mali.',
    badge: 'Relation Client',
  },
  {
    period: '01 janv. – 31 mars 2020',
    role: 'Stagiaire en gestion',
    company: 'Caisse Malienne de Sécurité Sociale (CMSS)',
    description:
      'Émission sur les ressources de la caisse, traitement des dossiers de validation de services et de détachement. Tenue du registre de liaison, gestion des ordres de recette et archivage administratif.',
    badge: 'Gestion Administrative',
  },
]

const SKILLS = [
  {
    name: 'Management, Gestion & RH',
    detail: 'Stratégie, coordination d’équipes, gestion administrative et financière.',
    level: 92,
  },
  {
    name: 'Entrepreneuriat & Stratégie',
    detail: 'Développement commercial, création d’offres et recherche de marchés.',
    level: 90,
  },
  {
    name: 'Pilotage de Projets Numériques',
    detail: 'Conception fonctionnelle, VOD, ERP, plateformes scolaires et suivi dev.',
    level: 88,
  },
  {
    name: 'Informatique & Infographie',
    detail: 'Bureautique, maintenance, Photoshop, Illustrator et InDesign.',
    level: 85,
  },
  {
    name: 'Relation Client & Formation',
    detail: 'Accompagnement d’apprenants, écoute active et résolution de litiges.',
    level: 90,
  },
]

const EDUCATION = [
  {
    year: '2024',
    diploma: 'Formation pratique en infographie avancée',
    institution: 'Adobe Photoshop, Illustrator, InDesign · 07 fév. – 01 mars 2024',
  },
  {
    year: '2022',
    diploma: 'Attestation d’Admissibilité au DUT',
    institution: 'Institut Universitaire de Gestion (IUG), Bamako',
  },
  {
    year: '2017',
    diploma: 'Licence Professionnelle en Gestion des Ressources Humaines',
    institution: 'Institut Universitaire de Gestion (IUG), Bamako',
  },
  {
    year: '2013',
    diploma: 'Baccalauréat en Sciences Humaines',
    institution: 'Lycée Michel Allaire de Bougouni',
  },
]

const CONTACT_ITEMS = [
  {
    label: 'Email',
    value: 'jeanpauldiarra06@gmail.com',
    href: 'mailto:jeanpauldiarra06@gmail.com',
    icon: Mail,
  },
  {
    label: 'Téléphone principal',
    value: '77 53 10 53',
    href: 'tel:+22377531053',
    icon: Phone,
  },
  {
    label: 'Téléphone secondaire',
    value: '66 53 10 53',
    href: 'tel:+22366531053',
    icon: Phone,
  },
  {
    label: 'Localisation',
    value: 'Kati – Hèrèmakono, Mali',
    href: null,
    icon: MapPin,
  },
]

const RING_RADIUS = 52
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

function App() {
  const rootRef = useRef(null)
  const heroRef = useRef(null)
  const [navScrolled, setNavScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Navbar morphing via IntersectionObserver on Hero section
  useEffect(() => {
    const heroEl = heroRef.current
    if (!heroEl) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setNavScrolled(!entry.isIntersecting)
      },
      {
        root: null,
        threshold: 0.12,
      },
    )

    observer.observe(heroEl)
    return () => observer.disconnect()
  }, [])

  // All GSAP animations scoped inside gsap.context() with cleanup
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero stagger entrance (0.12s step)
      gsap.from('.hero-anim', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        clearProps: 'transform,opacity',
      })

      // About section fade-up on scroll
      gsap.from('.about-anim', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.08,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#a-propos',
          start: 'top 76%',
          once: true,
        },
      })

      // Experience timeline cards slide-in + single dot pulse
      const expItems = gsap.utils.toArray('.exp-item')
      const isDesktop = window.matchMedia('(min-width: 768px)').matches

      expItems.forEach((item, index) => {
        const card = item.querySelector('.exp-card')
        const dot = item.querySelector('.timeline-dot')
        const fromX = isDesktop ? (index % 2 === 0 ? -48 : 48) : -28

        if (card) {
          gsap.from(card, {
            x: fromX,
            y: 16,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              once: true,
              onEnter: () => {
                if (dot) {
                  dot.classList.add('timeline-dot-pulsed')
                }
              },
            },
          })
        }
      })

      // Skills circular mastery grid — SVG stroke + animated counter
      const skillCards = gsap.utils.toArray('.skill-card')
      skillCards.forEach((card, index) => {
        const ring = card.querySelector('.skill-ring-progress')
        const counterEl = card.querySelector('.skill-counter')
        const target = Number(card.getAttribute('data-level') || 0)

        gsap.from(card, {
          y: 32,
          opacity: 0,
          duration: 0.75,
          delay: index * 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#competences',
            start: 'top 74%',
            once: true,
          },
        })

        if (ring) {
          const targetOffset = RING_CIRCUMFERENCE * (1 - target / 100)
          gsap.fromTo(
            ring,
            { strokeDashoffset: RING_CIRCUMFERENCE },
            {
              strokeDashoffset: targetOffset,
              duration: 1.35,
              delay: index * 0.1,
              ease: 'power2.inOut',
              scrollTrigger: {
                trigger: '#competences',
                start: 'top 74%',
                once: true,
              },
            },
          )
        }

        if (counterEl) {
          const counterState = { val: 0 }
          gsap.to(counterState, {
            val: target,
            duration: 1.35,
            delay: index * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#competences',
              start: 'top 74%',
              once: true,
            },
            onUpdate: () => {
              counterEl.textContent = `${Math.round(counterState.val)}%`
            },
          })
        }
      })

      // Formation staggered cards
      gsap.from('.edu-card', {
        y: 32,
        opacity: 0,
        duration: 0.78,
        ease: 'power3.out',
        stagger: 0.15,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#formation',
          start: 'top 76%',
          once: true,
        },
      })

      // Contact staggered icons/items
      gsap.from('.contact-anim', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        stagger: 0.1,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 78%',
          once: true,
        },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#0A0A14] text-[#F0EFF4]">
      {/* Global CSS turbulence noise overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* A. NAVBAR — La Signature Flottante */}
      <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
        <nav
          aria-label="Navigation principale"
          className={`flex items-center justify-between gap-4 md:gap-8 px-4 md:px-6 py-2.5 rounded-[2rem] border transition-all duration-500 ${navScrolled
              ? 'bg-[#F0EFF4]/80 text-[#18181B] border-[#18181B]/10 backdrop-blur-xl shadow-lg shadow-[#0A0A14]/15'
              : 'bg-[#0A0A14]/20 text-[#F0EFF4] border-white/10 backdrop-blur-md'
            } max-w-4xl w-full md:w-auto`}
        >
          <a
            href="#accueil"
            className="flex items-center gap-2.5 shrink-0 link-lift focus:outline-none"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#7B61FF] font-mono text-xs font-semibold tracking-tight text-[#F0EFF4] shadow-aura-sm">
              JPD
            </span>
            <span className="text-sm font-semibold tracking-tight hidden sm:inline">
              Jean Paul Diarra
            </span>
          </a>

          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`link-lift text-xs font-medium tracking-wide transition-colors ${navScrolled
                    ? 'text-[#18181B]/80 hover:text-[#7B61FF]'
                    : 'text-[#F0EFF4]/80 hover:text-[#F0EFF4]'
                  }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={CV_FILE_URL}
              download="CV-Jean-Paul-Diarra.pdf"
              className="btn-magnetic inline-flex items-center gap-1.5 rounded-[2rem] bg-[#7B61FF] px-4 py-2 text-xs font-semibold text-[#F0EFF4] shadow-aura-sm hover:bg-[#6A4FF0] hover:shadow-aura-md"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Télécharger CV</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className={`md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${navScrolled
                  ? 'border-[#18181B]/15 text-[#18181B]'
                  : 'border-white/20 text-[#F0EFF4]'
                }`}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile dropdown pill */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden fixed top-[4.6rem] left-4 right-4 mx-auto max-w-sm rounded-[2rem] border p-5 backdrop-blur-xl shadow-2xl transition-all ${navScrolled
                ? 'bg-[#F0EFF4]/95 text-[#18181B] border-[#18181B]/10'
                : 'bg-[#0A0A14]/92 text-[#F0EFF4] border-white/15'
              }`}
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-[1.5rem] px-4 py-2.5 text-sm font-medium transition-colors hover:bg-[#7B61FF]/15 hover:text-[#7B61FF]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        {/* B. SECTION HERO — La Première Impression */}
        <section
          id="accueil"
          ref={heroRef}
          className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#0A0A14] px-6 pt-28 pb-16"
        >
          {/* Unsplash digital texture background with heavy dark gradient overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-35"
            style={{ backgroundImage: `url(${HERO_TEXTURE_URL})` }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#0A0A14]/88 via-[#0A0A14]/82 to-[#0A0A14]"
            aria-hidden="true"
          />
          {/* Subtle violet aura glow orb */}
          <div
            className="aura-orb pointer-events-none absolute top-1/2 left-1/2 h-[34rem] w-[34rem] rounded-full bg-[#7B61FF]/30 blur-[120px]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
            {/* Photo de profil */}
            <div className="hero-anim mb-7 h-32 w-32 md:h-36 md:w-36 overflow-hidden rounded-full border-2 border-[#7B61FF] bg-[#18181B]/90 shadow-aura-md">
              <img
                src="./Portrait%20professionnel%20en%20blazer%20bleu%20cobalt.png"
                alt="Jean Paul Diarra"
                className="h-full w-full rounded-full object-cover object-top"
              />
            </div>

            {/* Subtle top tag */}
            <div className="hero-anim mb-5 inline-flex items-center gap-2 rounded-[2rem] border border-white/10 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#7B61FF]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F0EFF4]/80">
                Cyber Sono SARL · Lauréat NEA 2021
              </span>
            </div>

            {/* Massive bold name with accent glow */}
            <h1 className="hero-anim hero-name-glow font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[-0.02em] leading-[1.04] text-[#F0EFF4]">
              Jean Paul Diarra
            </h1>

            {/* Dramatic Serif title beneath name */}
            <p className="hero-anim mt-5 font-serif text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight text-[#C7BFFF]">
              Entrepreneur, Dirigeant &amp; Porteur de projets numériques
            </p>

            {/* 3 Monospace indicators */}
            <div className="hero-anim mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-xs sm:text-sm text-[#F0EFF4]/75">
              {HERO_STATS.map((stat, idx) => (
                <React.Fragment key={stat.value}>
                  <span className="inline-flex items-center gap-1.5">
                    {stat.value}
                  </span>
                  {idx < HERO_STATS.length - 1 && (
                    <span className="text-[#7B61FF]" aria-hidden="true">
                      •
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Dual CTA buttons */}
            <div className="hero-anim mt-10 flex flex-col sm:flex-row items-center gap-4">
              <a
                href={CV_FILE_URL}
                download="CV-Jean-Paul-Diarra.pdf"
                className="btn-magnetic inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-[2rem] bg-[#7B61FF] px-8 py-3.5 text-sm font-semibold text-[#F0EFF4] shadow-aura-md hover:bg-[#6A4FF0] hover:shadow-aura-lg"
              >
                <Download className="h-4 w-4" />
                <span>Télécharger CV</span>
              </a>

              <a
                href="#contact"
                className="btn-magnetic inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-[2rem] border border-white/20 bg-white/[0.03] px-8 py-3.5 text-sm font-semibold text-[#F0EFF4] backdrop-blur-md hover:border-[#7B61FF] hover:bg-[#7B61FF]/10"
              >
                <Mail className="h-4 w-4 text-[#7B61FF]" />
                <span>Me contacter</span>
              </a>
            </div>
          </div>

          {/* Subtle scroll indicator */}
          <a
            href="#a-propos"
            aria-label="Défiler vers la section À propos"
            className="hero-anim absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[#F0EFF4]/45 transition-colors hover:text-[#7B61FF]"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
              Scroll
            </span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </section>

        {/* C. À PROPOS — Le Manifeste Personnel */}
        <section
          id="a-propos"
          className="relative w-full bg-[#F0EFF4] text-[#18181B] py-24 md:py-32 px-6"
        >
          <div className="mx-auto max-w-5xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-start">
              {/* Left column: Dramatic title */}
              <div className="about-anim lg:col-span-4 lg:pr-10">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#7B61FF] mb-3">
                  01 / Manifeste
                </p>
                <h2 className="font-serif text-5xl md:text-6xl leading-[0.98] text-[#18181B]">
                  À propos
                </h2>
                <div className="mt-6 inline-flex items-center gap-2.5 rounded-[2rem] border border-[#7B61FF]/25 bg-[#7B61FF]/10 px-4 py-2 text-xs font-medium text-[#18181B]">
                  <Award className="h-4 w-4 text-[#7B61FF] shrink-0" />
                  <span>4ᵉ lauréat NEA · 2ᵉ édition (2021)</span>
                </div>
              </div>

              {/* Right column separated by thin 2px vertical accent line on desktop */}
              <div className="about-anim lg:col-span-8 lg:border-l-2 lg:border-[#7B61FF] lg:pl-12">
                <p className="font-sans text-lg sm:text-[19px] md:text-[20px] leading-[1.78] text-[#18181B]/90">
                  Entrepreneur et dirigeant de <strong className="font-semibold text-[#18181B]">Cyber Sono SARL</strong>, spécialisé dans la gestion d’entreprise, la formation, l’informatique et la transformation numérique. Mon parcours en <strong className="font-semibold text-[#18181B]">Gestion des Ressources Humaines</strong>, complété par une expérience opérationnelle et entrepreneuriale, me permet de piloter des équipes, développer des activités et conduire des projets numériques à fort impact.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-[2rem] border border-[#18181B]/10 bg-white/80 p-5 shadow-sm">
                    <span className="font-mono text-xs text-[#7B61FF]">01</span>
                    <p className="mt-1.5 text-sm font-semibold text-[#18181B]">
                      Vision Entrepreneuriale
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#18181B]/65">
                      Stratégie multi-secteurs et création de services depuis 2016.
                    </p>
                  </div>
                  <div className="rounded-[2rem] border border-[#18181B]/10 bg-white/80 p-5 shadow-sm">
                    <span className="font-mono text-xs text-[#7B61FF]">02</span>
                    <p className="mt-1.5 text-sm font-semibold text-[#18181B]">
                      Transformation Digitale
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#18181B]/65">
                      Conception VOD, gestion scolaire QR Code et ERP intégré.
                    </p>
                  </div>
                  <div className="rounded-[2rem] border border-[#18181B]/10 bg-white/80 p-5 shadow-sm">
                    <span className="font-mono text-xs text-[#7B61FF]">03</span>
                    <p className="mt-1.5 text-sm font-semibold text-[#18181B]">
                      Pédagogie &amp; RH
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#18181B]/65">
                      Formation professionnelle, accompagnement et écoute client.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* D. EXPÉRIENCE — La Timeline Vivante */}
        <section
          id="experience"
          className="relative w-full overflow-hidden bg-[#0A0A14] py-24 md:py-32 px-6"
        >
          <div
            className="pointer-events-none absolute -top-20 right-0 h-96 w-96 rounded-full bg-[#7B61FF]/15 blur-[130px]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-5xl">
            <div className="mb-16 md:mb-20 text-left md:text-center">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#7B61FF] mb-3">
                02 / Parcours
              </p>
              <h2 className="font-serif text-5xl md:text-6xl text-[#F0EFF4]">
                Expériences clés
              </h2>
            </div>

            <div className="relative">
              {/* Thin vertical accent line (left on mobile, center on desktop) */}
              <div
                className="absolute top-0 bottom-0 left-[11px] md:left-1/2 md:-translate-x-1/2 w-px bg-[#7B61FF]/55"
                aria-hidden="true"
              />

              <div className="flex flex-col gap-10 md:gap-14">
                {EXPERIENCES.map((exp, index) => {
                  const isLeft = index % 2 === 0

                  return (
                    <div
                      key={exp.role}
                      className="exp-item relative grid grid-cols-1 md:grid-cols-2 items-center gap-6"
                    >
                      {/* Timeline accent dot */}
                      <span
                        className="timeline-dot absolute left-[5px] md:left-1/2 md:-translate-x-1/2 top-8 md:top-1/2 md:-translate-y-1/2 z-10 h-3.5 w-3.5 rounded-full bg-[#7B61FF] ring-4 ring-[#0A0A14]"
                        aria-hidden="true"
                      />

                      {/* Card positioned left/right alternating on desktop */}
                      <div
                        className={`pl-10 md:pl-0 ${isLeft
                            ? 'md:col-start-1 md:pr-12'
                            : 'md:col-start-2 md:pl-12'
                          }`}
                      >
                        <article className="exp-card rounded-[2rem] bg-[#F0EFF4] p-7 md:p-8 text-[#18181B] shadow-xl shadow-[#0A0A14]/40 border border-white/60">
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                            <span className="font-mono text-xs font-medium text-[#7B61FF]">
                              {exp.period}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-[2rem] bg-[#7B61FF]/12 px-3 py-1 font-mono text-[11px] text-[#5B41E0]">
                              <Briefcase className="h-3 w-3" />
                              {exp.badge}
                            </span>
                          </div>

                          <h3 className="font-sans text-xl md:text-2xl font-bold tracking-tight text-[#18181B]">
                            {exp.role}
                          </h3>
                          <p className="mt-1 font-sans text-sm font-medium text-[#18181B]/60">
                            {exp.company}
                          </p>
                          <p className="mt-4 font-sans text-sm leading-relaxed text-[#18181B]/80">
                            {exp.description}
                          </p>
                        </article>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* E. COMPÉTENCES — Le Tableau de Bord (Pattern 2 : Grille de Maîtrise) */}
        <section
          id="competences"
          className="relative w-full bg-[#F0EFF4] text-[#18181B] py-24 md:py-32 px-6"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-16 text-left md:text-center">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#7B61FF] mb-3">
                03 / Tableau de Bord
              </p>
              <h2 className="font-serif text-5xl md:text-6xl text-[#18181B]">
                Compétences clés
              </h2>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
              {SKILLS.map((skill) => (
                <div
                  key={skill.name}
                  data-level={skill.level}
                  className="skill-card group flex w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] flex-col items-center rounded-[2rem] border border-[#18181B]/10 bg-white p-8 text-center shadow-lg shadow-[#0A0A14]/[0.04] transition-all duration-300 hover:border-[#7B61FF]/40 hover:shadow-aura-sm"
                >
                  {/* Circular SVG Mastery Ring */}
                  <div className="relative mb-6 flex h-32 w-32 items-center justify-center">
                    <svg
                      className="h-full w-full -rotate-90"
                      viewBox="0 0 128 128"
                      aria-hidden="true"
                    >
                      <circle
                        cx="64"
                        cy="64"
                        r={RING_RADIUS}
                        fill="none"
                        stroke="#E2E0EC"
                        strokeWidth="8"
                      />
                      <circle
                        className="skill-ring-progress"
                        cx="64"
                        cy="64"
                        r={RING_RADIUS}
                        fill="none"
                        stroke="#7B61FF"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={RING_CIRCUMFERENCE}
                        strokeDashoffset={RING_CIRCUMFERENCE}
                      />
                    </svg>
                    <span className="skill-counter absolute font-mono text-2xl font-semibold tracking-tight text-[#18181B]">
                      0%
                    </span>
                  </div>

                  <h3 className="font-sans text-lg font-bold tracking-tight text-[#18181B]">
                    {skill.name}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-[#18181B]/65">
                    {skill.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* F. FORMATION — Les Fondations */}
        <section
          id="formation"
          className="relative w-full bg-[#0A0A14] text-[#F0EFF4] py-24 md:py-32 px-6"
        >
          <div className="mx-auto max-w-4xl">
            <div className="mb-14 md:mb-16 text-left md:text-center">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#7B61FF] mb-3">
                04 / Fondations
              </p>
              <h2 className="font-serif text-5xl md:text-6xl text-[#F0EFF4]">
                Formation
              </h2>
            </div>

            <div className="flex flex-col gap-5">
              {EDUCATION.map((item) => (
                <article
                  key={`${item.year}-${item.diploma}`}
                  className="edu-card group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[2rem] border border-white/10 bg-[#18181B]/80 p-7 md:p-8 backdrop-blur-md transition-all duration-300 hover:border-[#7B61FF]/50 hover:bg-[#18181B]"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#7B61FF]/15 text-[#7B61FF]">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-sans text-lg md:text-xl font-bold tracking-tight text-[#F0EFF4]">
                        {item.diploma}
                      </h3>
                      <p className="mt-1 font-sans text-sm text-[#F0EFF4]/65">
                        {item.institution}
                      </p>
                    </div>
                  </div>
                  <span className="self-start sm:self-center shrink-0 rounded-[2rem] border border-[#7B61FF]/35 bg-[#7B61FF]/10 px-4 py-1.5 font-mono text-sm font-semibold text-[#A795FF]">
                    {item.year}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* G. CONTACT — Le Pont */}
        <section
          id="contact"
          className="relative w-full overflow-hidden bg-[#0A0A14] px-6 pb-20 pt-8"
        >
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] md:rounded-[3rem] border border-[#7B61FF]/30 bg-gradient-to-br from-[#18181B] via-[#131126] to-[#0E0C1E] p-8 sm:p-12 md:p-16 shadow-aura-lg">
            {/* Subtle glowing background accent */}
            <div
              className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#7B61FF]/30 blur-[100px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[#7B61FF]/20 blur-[100px]"
              aria-hidden="true"
            />

            <div className="relative z-10 text-center">
              <p className="contact-anim font-mono text-xs uppercase tracking-[0.22em] text-[#9D8AFF] mb-3">
                05 / Le Pont
              </p>
              <h2 className="contact-anim font-serif text-5xl sm:text-6xl md:text-7xl leading-[0.98] text-[#F0EFF4]">
                Travaillons ensemble
              </h2>
              <p className="contact-anim mx-auto mt-5 max-w-xl font-sans text-sm sm:text-base leading-relaxed text-[#F0EFF4]/70">
                Un projet numérique, une collaboration entrepreneuriale ou un besoin en formation et gestion ? Échangeons directement.
              </p>

              {/* Contact links grid */}
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto text-left">
                {CONTACT_ITEMS.map((item) => {
                  const Icon = item.icon
                  const inner = (
                    <>
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#7B61FF]/20 text-[#9D8AFF] transition-colors group-hover:bg-[#7B61FF] group-hover:text-[#F0EFF4]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#F0EFF4]/50">
                          {item.label}
                        </p>
                        <p className="truncate font-sans text-sm sm:text-base font-medium text-[#F0EFF4]">
                          <span className={item.href ? 'underline-animated' : ''}>
                            {item.value}
                          </span>
                        </p>
                      </div>
                    </>
                  )

                  return item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      className="contact-anim link-lift group flex items-center gap-4 rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md transition-colors hover:border-[#7B61FF]/50 hover:bg-white/[0.07]"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div
                      key={item.label}
                      className="contact-anim group flex items-center gap-4 rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md"
                    >
                      {inner}
                    </div>
                  )
                })}
              </div>

              {/* Primary CTA buttons */}
              <div className="contact-anim mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="mailto:jeanpauldiarra06@gmail.com?subject=Contact%20depuis%20votre%20CV%20en%20ligne"
                  className="btn-magnetic inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-[2rem] bg-[#7B61FF] px-9 py-4 text-sm font-semibold text-[#F0EFF4] shadow-aura-md hover:bg-[#6A4FF0] hover:shadow-aura-lg"
                >
                  <Send className="h-4 w-4" />
                  <span>Envoyer un message</span>
                </a>

                <a
                  href={CV_FILE_URL}
                  download="CV-Jean-Paul-Diarra.pdf"
                  className="btn-magnetic inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-[2rem] border border-white/20 bg-white/[0.05] px-8 py-4 text-sm font-semibold text-[#F0EFF4] hover:border-[#7B61FF] hover:bg-[#7B61FF]/15"
                >
                  <Download className="h-4 w-4 text-[#9D8AFF]" />
                  <span>Télécharger mon CV</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* H. PIED DE PAGE */}
      <footer className="relative rounded-t-[4rem] border-t border-white/10 bg-[#06060C] px-6 py-10">
        <div className="mx-auto flex max-w-5xl flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="font-sans text-sm font-semibold text-[#F0EFF4]">
              Jean Paul Diarra
            </p>
            <p className="mt-0.5 font-sans text-xs text-[#F0EFF4]/50">
              Fait avec le vibe coding · 2026
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 rounded-[2rem] border border-emerald-500/25 bg-emerald-500/10 px-4 py-1.5">
            <span className="online-dot h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="font-mono text-xs text-emerald-300">En ligne</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
