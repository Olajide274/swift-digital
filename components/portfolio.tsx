'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { MotionRoot, Reveal } from '@/components/motion'
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { BrandLockup } from '@/components/brand-lockup'
import { ThemeToggle } from '@/components/theme-toggle'
import type { WorkProject } from '@/lib/content'
import { BriefBuilder } from '@/components/brief-builder'
import { SelectedWork } from '@/components/selected-work'
import { ProductShowcase } from '@/components/product-showcase'
import { AboutSection, ConsentNotice, ContactSection, EngineeringSection, FaqSection, HowItWorks, Pricing } from '@/components/site-sections'
import { browserAddress, VILLA_URL } from '@/lib/links'
import { motionTokens } from '@/lib/motion'

const whatsapp = 'https://wa.me/2348165212254?text=Hello%20Swift%20Digital%20Services%2C%20I%27d%20like%20to%20discuss%20a%20website'
const navItems = [{label:'Work',href:'#work'},{label:'Products',href:'#products'},{label:'How we build',href:'#how-we-build'},{label:'Pricing',href:'#pricing'}]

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
        const headerOffset = (document.querySelector<HTMLElement>('.site-header')?.getBoundingClientRect().height ?? 64) + 12
        const top = section.getBoundingClientRect().top + window.scrollY - headerOffset
        window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
      }
      window.history.replaceState(null, '', href)
    }, 210)
  }

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current && window.matchMedia('(max-width: 1023px)').matches) toggleRef.current?.focus()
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
    const desktopBreakpoint = window.matchMedia('(min-width: 1024px)')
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
      const headerOffset = (document.querySelector<HTMLElement>('.site-header')?.getBoundingClientRect().height ?? 64) + 12
      const current = sections.filter((section) => {
        const bounds = section.getBoundingClientRect()
        return bounds.top <= headerOffset && bounds.bottom > headerOffset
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
      <nav className="desktop-nav hidden lg:flex" aria-label="Main navigation">{navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
      <div className="header-actions">
        <a className="header-cta hidden lg:inline-flex" href="#brief">Start a project <ArrowRight /></a>
        <ThemeToggle />
        <button ref={toggleRef} className="menu-toggle grid lg:hidden" type="button" aria-label="Open navigation" aria-expanded={open} aria-controls="mobile-drawer" onClick={() => setOpen((value) => !value)}><Menu /></button>
      </div>
      <span className="nav-scroll-progress" aria-hidden="true" style={{ transform: `scaleX(${scrollProgress})` }} />
    </header>
      <button className={`mobile-backdrop lg:hidden${open ? ' is-open' : ''}`} type="button" aria-label="Dismiss navigation backdrop" tabIndex={-1} onClick={closeDrawer} />
      <div className={`mobile-drawer lg:hidden${open ? ' is-open' : ''}`} id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation" aria-hidden={!open} inert={!open}>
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

const heroProjects = [
  { name: 'Villa Engracia Suites', url: VILLA_URL, desktop: '/work/villa-engracia-desktop.png', mobile: '/work/villa-engracia-mobile.png', alt: 'Villa Engracia Suites website', demo: false },
  { name: 'Kacé', url: 'https://kace-demo.vercel.app', desktop: '/work/kace-desktop.png', mobile: '/work/kace-mobile.png', alt: 'Kacé tailoring website', demo: true },
  { name: 'Kaduna Homes', url: 'https://kadunahomes.vercel.app', desktop: '/work/kaduna-homes-desktop.png', mobile: '/work/kaduna-homes-mobile.png', alt: 'Kaduna Homes marketplace', demo: true },
  { name: 'BTC Essential', url: 'https://btc-essential.vercel.app', desktop: '/work/btc-essential-desktop.png', mobile: '/work/btc-essential-mobile.png', alt: 'BTC Essential online store', demo: true },
  { name: 'Exploit Records', url: 'https://exploit-phi.vercel.app', desktop: '/work/exploit-desktop.png', mobile: '/work/exploit-mobile.png', alt: 'Exploit Records music studio website', demo: true },
]

function Hero() {
  const [introFinished, setIntroFinished] = useState(false)
  const [heroReady, setHeroReady] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)
  const [isInView, setIsInView] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const browserRef = useRef<HTMLDivElement>(null)
  const project = heroProjects[activeSlide]

  useEffect(() => {
    const finishIntro = () => setIntroFinished(true)
    window.addEventListener('swift:intro-finished', finishIntro, { once: true })
    return () => window.removeEventListener('swift:intro-finished', finishIntro)
  }, [])

  useEffect(() => {
    heroProjects.forEach(({ desktop, mobile }) => {
      const desktopImage = new window.Image()
      desktopImage.src = desktop
      const mobileImage = new window.Image()
      mobileImage.src = mobile
    })
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(motionQuery.matches)
    const updateMotion = () => setReducedMotion(motionQuery.matches)
    motionQuery.addEventListener('change', updateMotion)
    return () => motionQuery.removeEventListener('change', updateMotion)
  }, [])

  useEffect(() => {
    const browser = browserRef.current
    if (!browser) return
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), { threshold: 0.1 })
    observer.observe(browser)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!introFinished) return
    let active = true
    const timeout = window.setTimeout(() => { if (active) setHeroReady(true) }, 100)
    return () => { active = false; window.clearTimeout(timeout) }
  }, [introFinished])

  useEffect(() => {
    if (!isInView || reducedMotion) return
    const interval = window.setInterval(() => setActiveSlide((current) => (current + 1) % heroProjects.length), 2000)
    return () => window.clearInterval(interval)
  }, [isInView, reducedMotion])

  return <Reveal as="section" className="hero section-wrap" aria-labelledby="hero-title" ready={heroReady}><div className="hero-copy"><Reveal as="h1" id="hero-title" duration={motionTokens.duration.heroLine}>Websites and software that turn visitors into customers.</Reveal><Reveal as="p" className="hero-description" delay={motionTokens.heroContentDelay - motionTokens.stagger}>We build websites and business systems that help your customers find you, book and pay.</Reveal><Reveal className="hero-actions" delay={motionTokens.heroContentDelay - motionTokens.stagger * 2}><a className="button button-primary" href="#brief">Start a project <ArrowRight/></a><a className="button button-secondary" href={whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowUpRight/></a></Reveal><Reveal as="p" className="hero-subline">Websites, web apps and business systems for Nigerian companies.</Reveal></div><Reveal className="hero-visual" ariaLabel={`${project.name} website preview at ${browserAddress(project.url)}`}><div ref={browserRef} className="hero-showcase"><a className="hero-preview-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}><div className="hero-browser"><div className="browser-chrome"><span className="window-dots"><i/><i/><i/></span><span className="browser-address"><span>{browserAddress(project.url)}</span>{project.demo && <small>Demo build</small>}</span><span className="browser-arrow">↗</span></div><div className="browser-image hero-slideshow-screen">{heroProjects.map((slide, index) => <Image key={slide.name} src={slide.desktop} alt={index === activeSlide ? slide.alt : ''} fill priority={index === 0} sizes="(max-width: 767px) 100vw, 55vw" className={`hero-slide${index === activeSlide ? ' is-active' : ''}`} aria-hidden={index !== activeSlide}/>)}</div></div><div className="hero-phone"><Image src={project.mobile} alt={`${project.name} mobile website preview`} fill sizes="155px" /></div></a><div className="hero-slide-dots" role="group" aria-label="Choose project preview">{heroProjects.map((slide, index) => <button key={slide.name} type="button" aria-label={`Show ${slide.name}`} aria-pressed={index === activeSlide} className={index === activeSlide ? 'is-active' : ''} onClick={() => setActiveSlide(index)} />)}</div></div></Reveal></Reveal>
}

function IntroReveal(){const[visible,setVisible]=useState(false);useEffect(()=>{const finish=()=>window.dispatchEvent(new Event('swift:intro-finished'));if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||sessionStorage.getItem('swift-intro-seen')){window.setTimeout(finish,0);return}setVisible(true);sessionStorage.setItem('swift-intro-seen','1');const timer=window.setTimeout(finish,1200);return()=>window.clearTimeout(timer)},[]);return visible?<div className="intro-reveal" aria-hidden="true" onAnimationEnd={(event)=>{if(event.target!==event.currentTarget)return;window.dispatchEvent(new Event('swift:intro-finished'));setVisible(false)}}><Image src="/swift-mark-512.png" alt="" width={128} height={128} priority className="intro-logo"/></div>:null}

export function Portfolio({ projects }: { projects: WorkProject[] }){return <MotionRoot><IntroReveal/><SiteHeader/><main id="top"><Hero/><SelectedWork projects={projects}/><ProductShowcase/><EngineeringSection/><BriefBuilder/><HowItWorks/><Pricing/><AboutSection/><FaqSection/><ContactSection/></main><Reveal as="footer" className="site-footer section-wrap"><BrandLockup size="large"/><nav className="footer-links" aria-label="Footer navigation"><a href="#work">Work</a><a href="#products">Products</a><a href="#pricing">Pricing</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/cookies">Cookies</a><a href="mailto:info@swiftdigitalservices.com.ng">Email</a></nav><ConsentNotice/><span className="copyright">© 2026 Swift Digital Services, Kaduna. Websites and business software.</span></Reveal></MotionRoot>}
