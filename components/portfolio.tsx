'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { BriefBuilder } from '@/components/brief-builder'
import { SelectedWork } from '@/components/selected-work'
import { ProductShowcase } from '@/components/product-showcase'
import { AboutSection, ConsentNotice, ContactSection, EngineeringSection, FaqSection, HowItWorks, Pricing } from '@/components/site-sections'

const whatsapp = 'https://wa.me/2348165212254?text=Hello%20Swift%20Digital%20Services%2C%20I%27d%20like%20to%20discuss%20a%20website'
const navItems = [{ label: 'Work', href: '#work' }, { label: 'Products', href: '#products' }, { label: 'Engineering', href: '#systems' }, { label: 'Pricing', href: '#pricing' }]
const heroProjects = [
  { name: 'Villa Engracia', domain: 'engracia-black.vercel.app', src: '/work/villa-engracia-desktop.png', alt: 'Villa Engracia Suites website' },
  { name: 'Kacé', domain: 'kace-demo.vercel.app', src: '/work/kace-desktop.png', alt: 'Kacé tailoring brand website' },
  { name: 'Kaduna Homes', domain: 'kadunahomes.vercel.app', src: '/work/kaduna-homes-desktop.png', alt: 'Kaduna Homes property marketplace' },
  { name: 'BTC Essential', domain: 'btc-essential.vercel.app', src: '/work/btc-essential-desktop.png', alt: 'BTC Essential online store' },
]

function Brand({ footer = false }: { footer?: boolean }) {
  if (footer) return <a className="brand brand-footer" href="#top" aria-label="Swift Digital Services home"><Image src="/swift-logo-full.png" alt="Swift Digital Services — Building fast and reliable solutions" width={1200} height={630} /></a>
  return <a className="brand" href="#top" aria-label="Swift Digital Services home"><Image src="/swift-mark-512.png" alt="" width={32} height={32} priority/><span><strong>SWIFT DIGITAL SERVICES</strong><small>Building fast and reliable solutions</small></span></a>
}

function SiteHeader() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const focusable = () => Array.from(document.querySelectorAll<HTMLElement>('.mobile-drawer a, .mobile-drawer button')).filter((item) => !item.hasAttribute('disabled'))
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggleRef.current?.focus() }
      if (event.key === 'Tab') {
        const items = focusable()
        if (!items.length) return
        if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1)?.focus() }
        else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0].focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    window.requestAnimationFrame(() => focusable()[0]?.focus())
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])
  return <>
    <header className="site-header"><Brand/><nav className="desktop-nav" aria-label="Main navigation">{navItems.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav><a className="header-cta" href="#brief">Start a project <ArrowUpRight/></a><button ref={toggleRef} className="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-drawer" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></header>
    {open && <div className="mobile-drawer" id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation"><div className="drawer-top"><Brand/><button className="icon-button" onClick={() => { setOpen(false); toggleRef.current?.focus() }} aria-label="Close navigation"><X/></button></div><nav aria-label="Mobile navigation links">{navItems.map(item => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight/></a>)}</nav><a className="button button-primary" href="#brief" onClick={() => setOpen(false)}>Start a project <ArrowRight/></a><a className="drawer-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Chat on WhatsApp <ArrowUpRight/></a></div>}
  </>
}

function Hero() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const projects = heroProjects
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setActive(current => (current + 1) % projects.length), 5000)
    return () => window.clearInterval(timer)
  }, [paused, projects.length])
  const project = projects[active]
  return <section className="hero section-wrap" aria-labelledby="hero-title"><div className="hero-copy"><p className="eyebrow">Kaduna, Nigeria</p><h1 id="hero-title">Websites and software for Nigerian businesses.</h1><p className="hero-description">I build reliable websites and business systems that help customers find, book and buy.</p><div className="hero-actions"><a className="button button-primary" href="#brief">Start a project <ArrowRight/></a><a className="button button-secondary" href={whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowUpRight/></a></div><p className="hero-subline">Websites, web apps and business systems.</p></div><div className="hero-showcase" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}><div className="hero-browser"><div className="browser-chrome"><span className="window-dots"><i/><i/><i/></span><span className="browser-address">{project.domain}</span><span className="browser-arrow">↗</span></div><div className="hero-image-stack">{projects.map((item, index) => <div className={`hero-slide ${active === index ? 'active' : ''}`} key={item.src} aria-hidden={active !== index}><Image src={item.src} alt={item.alt} fill priority={index === 0} sizes="(max-width: 767px) 100vw, 55vw" /></div>)}</div></div><div className="hero-project-tabs" role="tablist" aria-label="Featured projects">{projects.map((item, index) => <button key={item.name} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div></div></section>
}

function IntroReveal() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    try { if (window.sessionStorage.getItem('swift-intro-seen')) return; window.sessionStorage.setItem('swift-intro-seen', '1') } catch { return }
    setVisible(true)
    const timer = window.setTimeout(() => setVisible(false), 1500)
    return () => window.clearTimeout(timer)
  }, [])
  return visible ? <div className="intro-reveal" aria-hidden="true"><span className="intro-glow"/><Image src="/swift-logo-full.png" alt="" width={1200} height={630} priority/></div> : null
}

export function Portfolio() {
  return <><IntroReveal/><SiteHeader/><main id="top"><Hero/><SelectedWork/><ProductShowcase/><EngineeringSection/><BriefBuilder/><HowItWorks/><Pricing/><AboutSection/><FaqSection/><ContactSection/></main><footer className="site-footer section-wrap"><Brand footer/><nav className="footer-links" aria-label="Footer navigation"><a href="#work">Work</a><a href="#products">Products</a><a href="#pricing">Pricing</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/cookies">Cookies</a><a href="mailto:swiftdigitalservices00@gmail.com">Email</a></nav><ConsentNotice/><span className="copyright">© 2026 Swift Digital Services</span></footer></>
}
