'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, MessageCircle, X } from 'lucide-react'

const whatsapp = 'https://wa.me/2348165212254?text=Hello%20Swift%20Digital%20Services%2C%20I%27d%20like%20to%20discuss%20a%20website'
const standards = ['Clear access and role permissions', 'Validated inputs and safe error handling', 'Secure connections and careful data handling', 'Backups, performance and accessible interfaces']
const faqs = [
  ['How long does a website take?', 'A few weeks is a useful starting point. Timing depends on the number of pages, how quickly content is ready and review speed.'],
  ['What do you need from me?', 'A short business brief, your services and prices, photos or brand assets, and one person who can review decisions.'],
  ['Do I need a domain or hosting?', 'No. I will explain the options and give you guidance before anything is purchased.'],
  ['Can I update it myself?', 'Yes. We can agree which content areas you can update, and I will include a walkthrough.'],
  ['How do payments work?', 'Scope, price and payment stages are agreed in writing before work begins.'],
  ['Who owns the code?', 'Ownership and third-party components are set out in the project agreement. Project-specific deliverables transfer as described there once payments are complete.'],
  ['How is my data protected?', 'Access controls, secure connections and careful handling are part of the build. The exact safeguards depend on the system and are documented before launch.'],
]

function SectionHeading({ label, title, copy, id }: { label: string; title: string; copy: string; id?: string }) {
  return <div className="section-heading"><p className="eyebrow">{label}</p><h2 id={id}>{title}</h2><p>{copy}</p></div>
}

export function EngineeringSection() {
  const systems = [
    ['Trade Escrow Protocol', 'Go · gRPC · PostgreSQL · Redis', 'Paystack webhooks and tamper-evident audit log', 'https://github.com/Olajide274/trade-escrow-protocol'],
    ['WayTrust', 'Go · Next.js', 'Waybill escrow for motor-park clerks', 'https://michael-olajide-portfolio.vercel.app'],
    ['CheckAm', 'Next.js · PostgreSQL', 'Lost and stolen phone checker', 'https://check-am-kappa.vercel.app'],
    ['1860 Travels ERP', 'Travel operations case study', 'Workflow design for travel operations', 'https://github.com/Olajide274/1860-travels-erp-case-study'],
  ]
  return <section id="systems" className="section-wrap engineering-section" aria-labelledby="systems-title"><SectionHeading label="ENGINEERING SYSTEMS" title="Engineering systems" copy="A few examples of deeper product and workflow engineering." id="systems-title" /><div className="system-list">{systems.map(([name, stack, copy, href])=><a href={href} target="_blank" rel="noreferrer" className="system-item" key={name}><span><strong>{name}</strong><small>{stack}</small><p>{copy}</p></span><ArrowUpRight aria-hidden="true" /></a>)}</div><ul className="engineering-points">{standards.map((item)=><li key={item}><Check aria-hidden="true" />{item}</li>)}</ul></section>
}

export function HowItWorks() {
  const steps = [['01','Talk about the goal','Share what the business needs to make easier.'],['02','Agree on the scope','Set priorities, content, budget and timeline in writing.'],['03','Build and review','Review a working direction and give feedback as the product takes shape.'],['04','Launch and support','Go live with a handover and a clear support plan.']]
  return <section id="process" className="section-wrap process-section" aria-labelledby="process-title"><SectionHeading label="THE PROCESS" title="How it works" copy="A straightforward process, from the first conversation through launch." id="process-title" /><div className="process-grid">{steps.map(([number,title,copy])=><article className="process-card" key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
}

export function Pricing() {
  const plans = [['Landing page','₦150,000','Single page','WhatsApp contact','Mobile-first layout','Google-ready basics'],['Business website','₦350,000','Multi-page','WhatsApp booking or ordering','Google Business Profile setup','Gallery, rooms, menu or products'],['Custom system','₦550,000','Admin dashboard','Bookings, stock or inventory','User accounts','Built around your workflow']]
  return <section id="pricing" className="section-wrap pricing-section" aria-labelledby="pricing-title"><SectionHeading label="PRICING" title="Pricing" copy="Starting points to make the first conversation easier. Final pricing depends on scope." id="pricing-title"/><div className="pricing-grid">{plans.map(([name,price,...features])=><article className="price-card" key={name}><h3>{name}</h3><p>Starting from</p><strong>{price}</strong><ul>{features.map(feature=><li key={feature}><Check aria-hidden="true"/>{feature}</li>)}</ul><a className="text-link" href="#brief">Discuss this option <ArrowRight aria-hidden="true"/></a></article>)}</div><p className="pricing-note">Domain and hosting guidance included. Final price depends on scope.</p></section>
}

export function AboutSection() {
  return <section id="about" className="section-wrap about-section" aria-labelledby="about-title"><div className="about-photo"><Image src="/images/michael-olajide-david-clear.png" alt="Michael Olajide David, founder of Swift Digital Services" width={480} height={480} sizes="(max-width: 767px) 70vw, 360px" /></div><div className="about-copy"><p className="eyebrow">ABOUT THE FOUNDER</p><h2 id="about-title">About the founder</h2><p className="about-name">Michael Olajide David</p><p>Independent software studio, Kaduna. I build websites and business systems for Nigerian companies, combining a practical engineering background with a focus on clear everyday workflows.</p><p>I studied Physics with Electronics at AFIT and work across client projects and software products.</p><div className="about-links"><a href="https://www.linkedin.com/in/michael-olajide-david-b27859383" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a><a href="https://github.com/Olajide274" target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a><a href="https://michael-olajide-portfolio.vercel.app" target="_blank" rel="noreferrer">Engineering portfolio <ArrowUpRight /></a></div></div></section>
}

export function FaqSection() {
  return <section id="faq" className="section-wrap faq-section" aria-labelledby="faq-title"><SectionHeading label="FAQ" title="FAQ" copy="Useful details before we talk about your project." id="faq-title"/><div className="faq-list">{faqs.map(([question, answer])=><details key={question}><summary>{question}<ChevronDown aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></section>
}

export function ContactSection() {
  return <section id="contact" className="section-wrap contact-section" aria-labelledby="contact-title"><div><p className="eyebrow">CONTACT</p><h2 id="contact-title">Contact</h2><p>Tell me what you need to build. I will get back to you and we can agree on the next step.</p></div><div className="contact-actions"><a className="button button-primary" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true"/> Chat on WhatsApp <ArrowUpRight aria-hidden="true"/></a><a className="contact-email" href="mailto:swiftdigitalservices00@gmail.com">swiftdigitalservices00@gmail.com</a></div></section>
}

export function ConsentNotice() {
 const [open, setOpen] = useState(false)
 const [choice, setChoice] = useState<'all'|'essential'|'custom'|null>(null)
 const [visible, setVisible] = useState(false)
 const [analytics, setAnalytics] = useState(false)
 const [marketing, setMarketing] = useState(false)
 useEffect(() => { try { const saved = window.localStorage.getItem('swift-consent'); if (saved) { const parsed = JSON.parse(saved) as { choice?: 'all'|'essential'|'custom'; analytics?: boolean; marketing?: boolean }; setChoice(parsed.choice ?? 'essential'); setAnalytics(Boolean(parsed.analytics)); setMarketing(Boolean(parsed.marketing)) } else { const timer = window.setTimeout(() => setVisible(true), 1000); return () => window.clearTimeout(timer) } } catch { window.localStorage.removeItem('swift-consent'); const timer = window.setTimeout(() => setVisible(true), 1000); return () => window.clearTimeout(timer) } }, [])
 const save = (next: 'all'|'essential'|'custom') => { const value = { choice: next, analytics: next==='all'||(next==='custom'&&analytics), marketing: next==='all'||(next==='custom'&&marketing), timestamp: new Date().toISOString(), version: 1 }; window.localStorage.setItem('swift-consent', JSON.stringify(value)); setChoice(next); setOpen(false) }
 return <>{visible&&!choice&&<aside className="consent-banner" aria-label="Cookie preferences"><p>Essential cookies make this site work. With permission, analytics cookies help us understand how it is used.</p><div><button onClick={()=>save('all')}>Accept all</button><button onClick={()=>save('essential')}>Essential only</button><button onClick={()=>setOpen(true)}>Customize</button></div></aside>}{open&&<div className="consent-backdrop" role="presentation" onMouseDown={(event)=>{if(event.target===event.currentTarget)setOpen(false)}}><section className="consent-dialog" role="dialog" aria-modal="true" aria-labelledby="consent-title"><button className="consent-close" onClick={()=>setOpen(false)} aria-label="Close preferences"><X /></button><p className="eyebrow">COOKIE PREFERENCES</p><h2 id="consent-title">Choose what you allow</h2><label><span><strong>Essential</strong><small>Required for core site features</small></span><input type="checkbox" checked disabled aria-label="Essential cookies always on"/></label><label><span><strong>Analytics</strong><small>Helps understand how the site is used</small></span><input type="checkbox" checked={analytics} onChange={e=>setAnalytics(e.target.checked)}/></label><label><span><strong>Marketing</strong><small>Off unless you choose to enable it</small></span><input type="checkbox" checked={marketing} onChange={e=>setMarketing(e.target.checked)}/></label><button className="button button-primary" onClick={()=>save('custom')}>Save preferences</button></section></div>}<button className="manage-consent" onClick={()=>setOpen(true)}>Cookie preferences</button></>
}
