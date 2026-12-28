'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Mail, MessageCircle, X } from 'lucide-react'
import { Reveal } from '@/components/motion'

const whatsapp = 'https://wa.me/2348165212254?text=Hello%20Swift%20Digital%20Services%2C%20I%27d%20like%20to%20discuss%20a%20website'
const standards = ['Clear access and role permissions', 'Validated inputs and safe error handling', 'Secure connections and careful data handling', 'Backups, performance and accessible interfaces']
const faqs = [
  ['How long does a website take?', 'It depends on the pages and how quickly you send content. We agree a timeline in writing before we start.'],
  ['What information do you need?', 'A short business brief, your services and prices, photos or brand assets, and one person who can review decisions.'],
  ['Is a domain or hosting required?', 'No. We will explain the options and give you guidance before anything is purchased.'],
  ['Can content be updated after launch?', 'Yes. We can agree which content areas you can update, and we will include a walkthrough.'],
  ['How do payments work?', 'Scope, price and payment stages are agreed in writing before work begins.'],
  ['Who owns the code?', 'Ownership and third-party components are set out in the project agreement. Project-specific deliverables transfer as described there once payments are complete.'],
  ['How will customer data be protected?', 'We use access controls, secure connections and careful handling of project information. The exact safeguards depend on the system and are documented before launch.'],
]

function SectionHeading({ label, title, copy, id }: { label?: string; title: string; copy: string; id?: string }) {
  return <div className="section-heading">{label && <Reveal as="p" className="eyebrow">{label}</Reveal>}<Reveal as="h2" id={id} delay={label ? 80 : 0}>{title}</Reveal><Reveal as="p" delay={160}>{copy}</Reveal></div>
}

export function EngineeringSection() {
  return <Reveal as="section" id="how-we-build" className="section-wrap engineering-section" aria-labelledby="how-we-build-title"><SectionHeading title="How we build" copy="These are the fundamentals we bring to every build." id="how-we-build-title" /><Reveal as="ul" className="engineering-points" staggerGroup>{standards.map((item)=><Reveal as="li" key={item}><Check aria-hidden="true" />{item}</Reveal>)}</Reveal><Reveal className="engineering-portfolio-link" delay={320}><a className="text-link" href="https://michael-olajide-portfolio.vercel.app" target="_blank" rel="noreferrer">My engineering portfolio <ArrowUpRight aria-hidden="true" /></a></Reveal></Reveal>
}

export function HowItWorks() {
  const steps = [['01','Talk about the goal','Tell us what your business needs.'],['02','Agree on the scope','We set priorities, content, budget and timeline in writing.'],['03','Build and review','We share a working direction and refine it with your feedback.'],['04','Launch and support','We launch with a handover and a clear support plan.']]
  const gridRef = useRef<HTMLDivElement>(null)
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const grid = gridRef.current
    const section = grid?.closest<HTMLElement>('.process-section')
    if (!grid || !section) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActiveStep(steps.length)
      return
    }
    let frame = 0
    const updateProgress = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const scrollPosition = window.scrollY
        const sectionTop = section.getBoundingClientRect().top + scrollPosition
        const finalCard = grid.lastElementChild?.getBoundingClientRect()
        if (!finalCard) return
        const start = sectionTop - window.innerHeight * 0.82
        const end = finalCard.top + scrollPosition + finalCard.height * 0.5 - window.innerHeight * 0.5
        const progress = Math.max(0, Math.min(1, (scrollPosition - start) / Math.max(1, end - start)))
        setActiveStep(progress * steps.length)
      })
    }
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    updateProgress()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  const timelineProgress = activeStep / steps.length
  return <Reveal as="section" id="process" className="section-wrap process-section" aria-labelledby="process-title"><SectionHeading label="THE PROCESS" title="How it works" copy="A straightforward process, from the first conversation through launch." id="process-title" /><Reveal staggerGroup><div ref={gridRef} className="process-grid" style={{ '--process-progress': timelineProgress } as CSSProperties}>{steps.map(([number,title,copy],index)=>{const segmentProgress=Math.max(0,Math.min(1,timelineProgress*(steps.length-1)-index));return <div className={`process-step${index <= timelineProgress*(steps.length-1) ? ' is-reached' : ''}`} key={number} style={{'--step-progress':`${segmentProgress*100}%`} as CSSProperties}><span className="process-number">{number}</span><Reveal as="article" className={`process-card${index < activeStep ? ' is-reached' : ''}`}><h3>{title}</h3><p>{copy}</p></Reveal></div>})}</div></Reveal></Reveal>
}

export function Pricing() {
  const plans = [['Landing page','₦150,000','Single page','WhatsApp contact','Mobile-first layout','Google-ready basics'],['Business website','₦350,000','Multi-page','WhatsApp booking or ordering','Google Business Profile setup','Gallery, rooms, menu or products'],['Custom system','₦550,000','Admin dashboard','Bookings, stock or inventory','User accounts','Built around your workflow']]
  return <Reveal as="section" id="pricing" className="section-wrap pricing-section" aria-labelledby="pricing-title"><SectionHeading title="Pricing" copy="Starting points to make the first conversation easier. Final pricing depends on scope." id="pricing-title"/><Reveal className="pricing-grid motion-grid">{plans.map(([name,price,...features],index)=><Reveal as="article" direction="grid" className="price-card" key={name} ><h3>{name}</h3><p>Starting from</p><strong>{price}</strong><ul>{features.map(feature=><li key={feature}><Check aria-hidden="true"/>{feature}</li>)}</ul><a className="text-link" href="#brief">Discuss this option <ArrowRight aria-hidden="true"/></a></Reveal>)}</Reveal><p className="pricing-note">Domain and hosting guidance included. Final price depends on scope.</p></Reveal>
}

export function AboutSection() {
  const [imageLoaded, setImageLoaded] = useState(false)
  return <Reveal as="section" id="about" className="section-wrap about-section" aria-labelledby="about-title"><Reveal className="about-photo" direction="left"><Image src="/images/michael-olajide-david-clear.png" alt="Michael Olajide David, founder of Swift Digital Services" width={480} height={480} sizes="(max-width: 767px) 70vw, 360px" className={`load-fade${imageLoaded ? ' image-loaded' : ''}`} onLoad={() => setImageLoaded(true)} /></Reveal><Reveal className="about-copy" direction="right"><h2 id="about-title">About the founder</h2><p className="about-name">Michael Olajide David</p><p>Michael Olajide David is the founder of Swift Digital Services and a full-stack developer based in Kaduna. His background is a BSc in Physics with Electronics from AFIT, and he leads the engineering on every build.</p><div className="about-links"><a href="https://www.linkedin.com/in/michael-olajide-david-b27859383" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a><a href="https://github.com/Olajide274" target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a><a href="https://michael-olajide-portfolio.vercel.app" target="_blank" rel="noreferrer">Engineering portfolio <ArrowUpRight /></a></div></Reveal></Reveal>
}

export function FaqSection() {
  return <Reveal as="section" id="faq" className="section-wrap faq-section" aria-labelledby="faq-title"><SectionHeading title="FAQ" copy="Useful details before we talk about your project." id="faq-title"/><Reveal as="div" className="faq-list" staggerGroup>{faqs.map(([question, answer])=><Reveal as="details" key={question}><summary>{question}<ChevronDown aria-hidden="true"/></summary><div className="faq-answer"><p>{answer}</p></div></Reveal>)}</Reveal></Reveal>
}

export function ContactSection() {
  return <Reveal as="section" id="contact" className="section-wrap contact-section" aria-labelledby="contact-title" staggerGroup><Reveal className="contact-copy"><h2 id="contact-title">Contact</h2><p>Tell us what you need to build. We&apos;ll review this and reply with scope and a quote.</p></Reveal><Reveal className="contact-actions" staggerGroup><Reveal as="a" className="button button-primary" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true"/> Chat on WhatsApp <ArrowUpRight aria-hidden="true"/></Reveal><div className="contact-email-stack"><Reveal as="a" className="contact-email-row" href="mailto:info@swiftdigitalservices.com.ng"><Mail aria-hidden="true"/><span className="contact-email-copy"><strong>Email</strong><span>info@swiftdigitalservices.com.ng</span></span></Reveal><Reveal as="a" className="contact-email-row" href="mailto:swiftdigitalservices00@gmail.com"><Mail aria-hidden="true"/><span className="contact-email-copy"><strong>Alternative email</strong><span>swiftdigitalservices00@gmail.com</span></span></Reveal></div></Reveal></Reveal>
}

export function ConsentNotice() {
 const [open, setOpen] = useState(false)
 const [choice, setChoice] = useState<'all'|'essential'|'custom'|null>(null)
 const [visible, setVisible] = useState(false)
 const [analytics, setAnalytics] = useState(false)
 const [marketing, setMarketing] = useState(false)
 useEffect(() => { try { const saved = window.localStorage.getItem('swift-consent'); if (saved) { const parsed = JSON.parse(saved) as { choice?: 'all'|'essential'|'custom'; analytics?: boolean; marketing?: boolean }; setChoice(parsed.choice ?? 'essential'); setAnalytics(Boolean(parsed.analytics)); setMarketing(Boolean(parsed.marketing)) } else { const timer = window.setTimeout(() => setVisible(true), 1000); return () => window.clearTimeout(timer) } } catch { window.localStorage.removeItem('swift-consent'); const timer = window.setTimeout(() => setVisible(true), 1000); return () => window.clearTimeout(timer) } }, [])
 const save = (next: 'all'|'essential'|'custom') => { const value = { choice: next, analytics: next==='all'||(next==='custom'&&analytics), marketing: next==='all'||(next==='custom'&&marketing), timestamp: new Date().toISOString(), version: 1 }; window.localStorage.setItem('swift-consent', JSON.stringify(value)); setChoice(next); setOpen(false) }
 const overlay = <>{visible&&!choice&&<aside className="consent-banner" aria-label="Cookie preferences"><p>Essential cookies make this site work. With permission, analytics cookies help us understand how it is used.</p><div><button onClick={()=>save('all')}>Accept all</button><button onClick={()=>save('essential')}>Essential only</button><button onClick={()=>setOpen(true)}>Customize</button></div></aside>}{open&&<div className="consent-backdrop" role="presentation" onMouseDown={(event)=>{if(event.target===event.currentTarget)setOpen(false)}}><section className="consent-dialog" role="dialog" aria-modal="true" aria-labelledby="consent-title"><button className="consent-close" onClick={()=>setOpen(false)} aria-label="Close preferences"><X /></button><p className="eyebrow">COOKIE PREFERENCES</p><h2 id="consent-title">Choose what you allow</h2><label><span><strong>Essential</strong><small>Required for core site features</small></span><input type="checkbox" checked disabled aria-label="Essential cookies always on"/></label><label><span><strong>Analytics</strong><small>Helps understand how the site is used</small></span><input type="checkbox" checked={analytics} onChange={e=>setAnalytics(e.target.checked)}/></label><label><span><strong>Marketing</strong><small>Off unless you choose to enable it</small></span><input type="checkbox" checked={marketing} onChange={e=>setMarketing(e.target.checked)}/></label><button className="button button-primary" onClick={()=>save('custom')}>Save preferences</button></section></div>}</>
 return <>{typeof document !== 'undefined' && createPortal(overlay, document.body)}<button className="manage-consent" onClick={()=>setOpen(true)}>Cookie preferences</button></>
}
