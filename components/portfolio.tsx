'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { MotionRoot, Reveal } from '@/components/motion'
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { BrandLockup } from '@/components/brand-lockup'
import { BriefBuilder } from '@/components/brief-builder'
import { SelectedWork } from '@/components/selected-work'
import { ProductShowcase } from '@/components/product-showcase'
import { AboutSection, ConsentNotice, ContactSection, EngineeringSection, FaqSection, HowItWorks, Pricing } from '@/components/site-sections'
import { browserAddress, VILLA_URL } from '@/lib/links'

const whatsapp = 'https://wa.me/2348165212254?text=Hello%20Swift%20Digital%20Services%2C%20I%27d%20like%20to%20discuss%20a%20website'
const navItems = [{label:'Work',href:'#work'},{label:'Products',href:'#products'},{label:'Engineering',href:'#systems'},{label:'Pricing',href:'#pricing'}]

function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const wasOpenRef = useRef(false)

  const closeDrawer = () => {
    setOpen(false)
    toggleRef.current?.focus()
  }

  const visitSection = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault()
    closeDrawer()
    window.setTimeout(() => {
      const section = document.querySelector<HTMLElement>(href)
      if (section) {
        const top = section.getBoundingClientRect().top + window.scrollY - 64
        window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
      }
      window.history.replaceState(null, '', href)
    }, 210)
  }

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current && window.matchMedia('(max-width: 767px)').matches) toggleRef.current?.focus()
      wasOpenRef.current = false
      return
    }

    wasOpenRef.current = true
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const focusable = () => Array.from(document.querySelectorAll<HTMLElement>('#mobile-drawer a[href], #mobile-drawer button:not([disabled])'))
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeDrawer()
      }
      if (event.key === 'Tab') {
        const items = focusable()
        if (!items.length) return
        if (event.shiftKey && document.activeElement === items[0]) {
          event.preventDefault()
          items.at(-1)?.focus()
        } else if (!event.shiftKey && document.activeElement === items.at(-1)) {
          event.preventDefault()
          items[0].focus()
        }
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  useEffect(() => {
    const desktopBreakpoint = window.matchMedia('(min-width: 768px)')
    const closeOnDesktop = () => {
      if (desktopBreakpoint.matches && open) setOpen(false)
    }
    window.addEventListener('resize', closeOnDesktop)
    return () => window.removeEventListener('resize', closeOnDesktop)
  }, [open])

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0)
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', updateProgress, { passive: true })
    updateProgress()
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  useEffect(() => {
    const sections = navItems.map(({ href }) => document.querySelector<HTMLElement>(href)).filter((section): section is HTMLElement => Boolean(section))
    if (!sections.length) return
    const updateActiveSection = () => {
      const current = sections.filter((section) => {
        const bounds = section.getBoundingClientRect()
        return bounds.top <= 64 && bounds.bottom > 64
      }).at(-1)
      setActiveSection(current ? `#${current.id}` : '')
    }
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    updateActiveSection()
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  return (
    <>
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <BrandLockup />
      <nav className="desktop-nav hidden md:flex" aria-label="Main navigation">{navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
      <a className="header-cta hidden md:inline-flex" href="#brief">Start a project <ArrowRight /></a>
      <button ref={toggleRef} className="menu-toggle grid md:hidden" type="button" aria-label="Open navigation" aria-expanded={open} aria-controls="mobile-drawer" onClick={() => setOpen((value) => !value)}><Menu /></button>
      <span className="nav-scroll-progress" aria-hidden="true" style={{ transform: `scaleX(${scrollProgress})` }} />
    </header>
      <button className={`mobile-backdrop md:hidden${open ? ' is-open' : ''}`} type="button" aria-label="Dismiss navigation backdrop" tabIndex={-1} onClick={closeDrawer} />
      <div className={`mobile-drawer md:hidden${open ? ' is-open' : ''}`} id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation" aria-hidden={!open} inert={!open}>
        <div className="drawer-top">
          <BrandLockup />
          <button ref={closeRef} className="icon-button" type="button" onClick={closeDrawer} aria-label="Close navigation"><X /></button>
        </div>
        <nav className="drawer-links" aria-label="Mobile navigation links">
          {navItems.map((item) => <a key={item.href} className={activeSection === item.href ? 'is-active' : undefined} href={item.href} onClick={(event) => visitSection(event, item.href)}>{item.label}</a>)}
        </nav>
        <div className="drawer-footer">
          <a className="button button-primary" href="#brief" onClick={(event) => visitSection(event, '#brief')}>Start a project <ArrowRight /></a>
          <a className="button button-secondary" href={whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowUpRight /></a>
        </div>
      </div>
    </>
  )
}

function Hero() {
  return <section className="hero section-wrap" aria-labelledby="hero-title"><Reveal className="hero-copy" delay={0.05}><p className="eyebrow">Software company, Kaduna</p><h1 id="hero-title">Websites and software that turn visitors into customers.</h1><p className="hero-description">We build reliable websites and business systems that help customers find, book and buy.</p><div className="hero-actions"><a className="button button-primary" href="#brief">Start a project <ArrowRight/></a><a className="button button-secondary" href={whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowUpRight/></a></div><p className="hero-subline">Websites, web apps and business systems for Nigerian companies.</p></Reveal><Reveal className="hero-visual" delay={0.15} distance={24} ariaLabel={`Villa Engracia Suites website preview at ${browserAddress(VILLA_URL)}`}><div className="hero-browser"><div className="browser-chrome"><span className="window-dots"><i/><i/><i/></span><span className="browser-address">{browserAddress(VILLA_URL)}</span><span className="browser-arrow">↗</span></div><div className="browser-image"><Image src="/work/villa-engracia-desktop.png" alt={`${browserAddress(VILLA_URL)} — Villa Engracia Suites desktop website`} fill priority sizes="(max-width: 767px) 100vw, 55vw"/></div></div><div className="hero-phone hero-phone-kace"><Image src="/work/kace-mobile.png" alt="Kacé mobile website" fill sizes="155px"/></div><div className="hero-phone hero-phone-btc"><Image src="/work/btc-essential-mobile.png" alt="BTC Essential mobile storefront" fill sizes="155px"/></div></Reveal></section>
}

function IntroReveal(){const[visible,setVisible]=useState(false);useEffect(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||sessionStorage.getItem('swift-intro-seen'))return;setVisible(true);sessionStorage.setItem('swift-intro-seen','1');const timer=window.setTimeout(()=>setVisible(false),900);return()=>window.clearTimeout(timer)},[]);return visible?<div className="intro-reveal" aria-hidden="true"><span className="intro-s">S</span><span className="intro-d">D</span></div>:null}

export function Portfolio(){return <MotionRoot><IntroReveal/><SiteHeader/><main id="top"><Hero/><SelectedWork/><ProductShowcase/><EngineeringSection/><BriefBuilder/><HowItWorks/><Pricing/><AboutSection/><FaqSection/><ContactSection/></main><Reveal as="footer" className="site-footer section-wrap"><BrandLockup size="large"/><nav className="footer-links" aria-label="Footer navigation"><a href="#work">Work</a><a href="#products">Products</a><a href="#pricing">Pricing</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/cookies">Cookies</a><a href="mailto:swiftdigitalservices00@gmail.com">Email</a></nav><ConsentNotice/><span className="copyright">© 2026 Swift Digital Services, Kaduna. Building fast and reliable solutions.</span></Reveal></MotionRoot>}
