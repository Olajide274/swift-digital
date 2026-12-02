'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Menu, X } from 'lucide-react'
import { BriefBuilder } from '@/components/brief-builder'
import { SelectedWork } from '@/components/selected-work'
import { CapabilityExplorer, ConsentNotice, FounderFaqContact, Pricing, ProcessAndStandards, SystemsAndArchitecture } from '@/components/portfolio-sections'

const whatsapp = 'https://wa.me/2348165212254?text=Hello%20Swift%20Digital%20Services%2C%20I%27d%20like%20to%20discuss%20a%20website'
const navItems = [
  { label: 'Work', href: '#work' },
  { label: 'Systems', href: '#systems' },
  { label: 'Build ideas', href: '#products' },
  { label: 'Start a project', href: '#brief' },
]

function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <a className={`brand-lockup ${compact ? 'brand-lockup-compact' : ''}`} href="#top" aria-label="Swift Digital Services home">
      <Image className="brand-mark" src="/swift-mark-512.png" alt="" width={52} height={52} priority />
      <span className="brand-copy">
        <span className="brand-name">SWIFT DIGITAL SERVICES</span>
        <span className="brand-tagline">BUILDING FAST AND RELIABLE SOLUTIONS.</span>
      </span>
    </a>
  )
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className="site-header">
      <BrandLockup compact />
      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
      </nav>
      <a className="header-cta" href={whatsapp} target="_blank" rel="noreferrer">
        Let&apos;s talk <ArrowUpRight aria-hidden="true" />
      </a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      {menuOpen && (
        <div className="mobile-navigation" id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div className="mobile-navigation-header"><BrandLockup compact /><button type="button" className="icon-button" aria-label="Close navigation" onClick={() => setMenuOpen(false)}><X aria-hidden="true" /></button></div>
          <nav aria-label="Mobile navigation links">
            {navItems.map((item, index) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{item.label}<ArrowUpRight aria-hidden="true" /></a>)}
          </nav>
          <a className="button button-primary mobile-nav-cta" href={whatsapp} target="_blank" rel="noreferrer"><span>Discuss a project</span><ArrowUpRight aria-hidden="true" /></a>
        </div>
      )}
    </header>
  )
}

function BuildConsole() {
  return (
    <aside className="build-console" aria-label="Example project build status">
      <div className="console-topline"><span className="console-pulse" /><span>BUILD SESSION / 001</span><span className="console-live">LIVE PREVIEW</span></div>
      <div className="console-body">
        <p className="console-kicker">CURRENTLY SHAPING</p>
        <p className="console-project">A better stay,<br /><span>one tap away.</span></p>
        <div className="console-spec"><span>01</span><span>Room discovery</span><Check aria-hidden="true" /></div>
        <div className="console-spec"><span>02</span><span>WhatsApp reservations</span><Check aria-hidden="true" /></div>
        <div className="console-spec console-spec-active"><span>03</span><span>Responsive experience</span><span className="console-loading" aria-label="In progress" /></div>
        <div className="console-progress" role="img" aria-label="Decorative build progress: 72 percent"><span /></div>
        <div className="console-foot"><span>DESIGN SYSTEM</span><span>72%</span></div>
      </div>
      <span className="console-orbit orbit-one" aria-hidden="true" />
      <span className="console-orbit orbit-two" aria-hidden="true" />
    </aside>
  )
}

function Hero() {
  const [wordIndex, setWordIndex] = useState(0)
  const rotatingWords = ['websites', 'web apps', 'systems', 'automations']

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return
    const timer = window.setInterval(() => setWordIndex((index) => (index + 1) % rotatingWords.length), 3200)
    return () => window.clearInterval(timer)
  }, [rotatingWords.length])

  return (
    <section className="hero section-wrap" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="hero-intro"><span className="availability-dot" /><span>INDEPENDENT SOFTWARE STUDIO</span><span className="hero-location">KADUNA, NIGERIA</span></div>
        <h1 id="hero-title">Fast, reliable <span className="hero-rotating" aria-live="polite">{rotatingWords[wordIndex]}</span><br />for businesses ready to <em>move.</em></h1>
        <p className="hero-description">I build websites and software for Nigerian businesses. WhatsApp booking and ordering come built in, so the next enquiry lands where you can act on it.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#brief"><span>Start a project</span><ArrowRight aria-hidden="true" /></a>
          <a className="button button-quiet" href={whatsapp} target="_blank" rel="noreferrer"><span>Chat on WhatsApp</span><ArrowUpRight aria-hidden="true" /></a>
        </div>
        <div className="hero-proof"><span>WEB DESIGN &amp; DEVELOPMENT</span><span className="proof-rule" /><span>WORKING ACROSS NIGERIA</span></div>
      </div>
      <div className="hero-stage">
        <div className="hero-mark-glow" aria-hidden="true" />
        <div className="hero-brand"><BrandLockup /></div>
        <BuildConsole />
        <div className="hero-float-card"><span className="float-card-icon"><Check aria-hidden="true" /></span><span><strong>Built to move people forward</strong><small>Clear path from first look to enquiry</small></span></div>
        <span className="hero-coordinate">10°31&apos;N 7°26&apos;E</span>
      </div>
      <a className="hero-scroll" href="#work"><span>SCROLL TO EXPLORE</span><ArrowDown aria-hidden="true" /></a>
    </section>
  )
}

function IntroReveal() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || sessionStorage.getItem('swift-intro-seen')) return
    setVisible(true)
    sessionStorage.setItem('swift-intro-seen', '1')
    const timer = window.setTimeout(() => setVisible(false), 1350)
    return () => window.clearTimeout(timer)
  }, [])

  if (!visible) return null
  return <div className="intro-reveal" aria-hidden="true"><div className="intro-lockup"><span className="intro-mark"><Image className="intro-mark-half intro-mark-s" src="/swift-mark-S.png" alt="" width={112} height={112} priority /><Image className="intro-mark-half intro-mark-d" src="/swift-mark-D.png" alt="" width={112} height={112} priority /></span><span>SWIFT DIGITAL SERVICES</span><small>BUILDING FAST AND RELIABLE SOLUTIONS.</small></div></div>
}

export function Portfolio() {
  return (
    <>
      <div className="background-scene" aria-hidden="true"><span className="ambient-orb ambient-cyan" /><span className="ambient-orb ambient-orange" /><span className="ambient-orb ambient-blue" /></div>
      <IntroReveal />
      <SiteHeader />
      <main id="top">
        <Hero />
        <SelectedWork />
        <CapabilityExplorer />
        <BriefBuilder />
        <SystemsAndArchitecture />
        <ProcessAndStandards />
        <Pricing />
        <FounderFaqContact />
      </main>
      <footer className="site-footer section-wrap">
        <BrandLockup compact />
        <p>Independent studio, Kaduna. Building fast and reliable solutions.</p>
        <nav className="footer-links" aria-label="Footer navigation"><a href="#work">Work</a><a href="#products">Build ideas</a><a href="#pricing">Pricing</a><a href="#contact">Contact</a><a href="https://github.com/Olajide274" target="_blank" rel="noreferrer">GitHub <ArrowUpRight aria-hidden="true" /></a><a href="https://www.linkedin.com/in/michael-olajide-david-b27859383" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight aria-hidden="true" /></a><a href="https://wa.me/2348165212254" target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight aria-hidden="true" /></a><a href="mailto:swiftdigitalservices00@gmail.com">Email <ArrowUpRight aria-hidden="true" /></a><a href="/privacy">Privacy Policy</a><a href="/terms">Terms & Conditions</a><a href="/cookies">Cookie Policy</a><a href="#top">Back to top</a></nav>
        <ConsentNotice />
        <span className="copyright">© 2026 Swift Digital Services</span>
      </footer>
    </>
  )
}
