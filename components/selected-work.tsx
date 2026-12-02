'use client'

import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Code2, Layers3, MoveUpRight } from 'lucide-react'

const projects = [
  { number: '01', name: 'Villa Engracia Suites', category: 'BOUTIQUE HOTEL · KADUNA', description: 'Three room types with nightly rates, WhatsApp reservations prefilled with room and price, gallery, rooftop bar, dining, security and directions.', label: 'CLIENT PROJECT', url: 'https://engracia-black.vercel.app', kind: 'hotel', display: 'A stay, one easy reservation away.' },
  { number: '02', name: 'Kacé', category: 'FASHION & TAILORING', description: 'A collection-led brand site with a save-your-picks shortlist and a request-a-design flow that leads to a fitting.', label: 'DEMO BUILD', url: 'https://kace-demo.vercel.app', kind: 'fashion', display: 'Wear the idea. Make it yours.' },
  { number: '03', name: 'Kaduna Homes', category: 'PROPERTY', description: 'A rental experience for browsing, booking and managing properties, connecting owners with verified contractors.', label: 'DEMO BUILD', url: 'https://kadunahomes.vercel.app', kind: 'property', display: 'Find a place to feel at home.' },
  { number: '04', name: 'BTC Essential', category: 'ONLINE STORE', description: 'An online store with category filters, quick view, a cart and pay-on-delivery checkout.', label: 'DEMO BUILD', url: 'https://btc-essential.vercel.app', kind: 'retail', display: 'Everyday style, made simple.' },
  { number: '05', name: 'Swift Digital Quote Tool', category: 'OWN PRODUCT', description: 'An interactive questionnaire with a live website preview and a price range tailored to the answers.', label: 'OWN PRODUCT', url: 'https://swiftdigital.vercel.app', kind: 'quote', display: 'A clearer first step for your next build.' },
]

const systems = [
  { number: '01', name: 'Trade Escrow Protocol', stack: 'Go · gRPC · PostgreSQL · Redis', detail: 'Paystack webhooks, tamper-evident audit log', href: 'https://github.com/Olajide274/trade-escrow-protocol', action: 'VIEW REPOSITORY' },
  { number: '02', name: 'WayTrust', stack: 'Go · Next.js', detail: 'Waybill escrow for motor-park clerks', href: 'https://michael-olajide-portfolio.vercel.app', action: 'ENGINEERING PORTFOLIO' },
  { number: '03', name: 'CheckAm', stack: 'Next.js · PostgreSQL', detail: 'Lost and stolen phone checker', href: 'https://check-am-kappa.vercel.app', action: 'VIEW LIVE SITE' },
  { number: '04', name: '1860 Travels ERP', stack: 'CASE STUDY', detail: 'A travel operations system, from the engineering portfolio', href: 'https://github.com/Olajide274/1860-travels-erp-case-study', action: 'VIEW CASE STUDY' },
]

const buildIdeas = [
  { name: 'School Management', detail: 'Admissions, attendance and fee tracking in one clear workflow.', chips: ['Admissions', 'Attendance', 'Fees'] },
  { name: 'Hotel Management', detail: 'Room availability, reservations and guest operations.', chips: ['Reservations', 'Rooms', 'Guest ops'] },
  { name: 'Clinic & Pharmacy', detail: 'Patient appointments, medicine stock and visit records.', chips: ['Appointments', 'Inventory', 'Records'] },
  { name: 'Inventory & POS', detail: 'Know what is in stock and what needs attention.', chips: ['Stock', 'Sales', 'Reports'] },
  { name: 'Church / NGO', detail: 'Coordinate people, programmes, giving and communications.', chips: ['People', 'Events', 'Giving'] },
  { name: 'Real Estate Manager', detail: 'Bring listings, viewings and property follow-up together.', chips: ['Listings', 'Viewings', 'Leads'] },
  { name: 'Booking & Appointments', detail: 'Let customers find a slot and make a request from any device.', chips: ['Calendar', 'Reminders', 'Requests'] },
  { name: 'Learning Management', detail: 'Organise learning materials, learners and progress.', chips: ['Courses', 'Learners', 'Progress'] },
]

function BrowserMockup({ kind, title }: { kind: string; title: string }) {
  return (
    <div className={`work-preview preview-${kind}`} aria-hidden="true">
      <div className="mock-window-bar"><span className="mock-dots"><i /><i /><i /></span><span className="mock-url">{kind === 'hotel' ? 'engracia-black.vercel.app' : kind === 'fashion' ? 'kace-demo.vercel.app' : kind === 'property' ? 'kadunahomes.vercel.app' : kind === 'retail' ? 'btc-essential.vercel.app' : 'swiftdigital.vercel.app'}</span><span className="mock-window-action">↗</span></div>
      <div className="mock-content">
        {kind === 'hotel' && <><div className="mock-hotel-image"><span>VILLA<br />ENGRACIA</span><i>SUITES · KADUNA</i></div><div className="mock-hotel-copy"><span>STAY A LITTLE LONGER</span><strong>{title}</strong><small>Rooms · Rooftop · Dining</small><b>RESERVE A ROOM <span>↗</span></b></div></>}
        {kind === 'fashion' && <><div className="mock-fashion-image"><span>KACÉ</span><small>MADE TO MEASURE</small></div><div className="mock-fashion-caption"><strong>{title}</strong><span>VIEW THE COLLECTION ↗</span></div></>}
        {kind === 'property' && <><div className="mock-property-top"><span>KADUNA HOMES</span><span>FIND YOUR PLACE</span></div><div className="mock-property-image"><span>FIND A PLACE<br />TO CALL YOURS</span></div><div className="mock-property-search"><i>Location</i><i>Property type</i><b>SEARCH</b></div></>}
        {kind === 'retail' && <><div className="mock-store-head"><span>BTC ESSENTIAL</span><span>NEW COLLECTION</span></div><div className="mock-store-grid"><span className="store-card store-card-one"><i>01</i></span><span className="store-card store-card-two"><i>02</i></span><span className="store-card store-card-three"><i>03</i></span></div><div className="mock-store-caption">EVERYDAY, REFINED <span>SHOP THE EDIT ↗</span></div></>}
        {kind === 'quote' && <><div className="mock-quote-kicker">START WITH WHAT YOU NEED</div><div className="mock-quote-title">Make your next<br /><em>move clear.</em></div><div className="mock-quote-progress"><span /></div><div className="mock-quote-choices"><i>Business website</i><i>Online store</i><i>Custom system</i></div></>}
      </div>
    </div>
  )
}

function ProjectCard({ project, featured = false }: { project: typeof projects[number]; featured?: boolean }) {
  return (
    <article className={`project-card glass-card ${featured ? 'project-card-featured' : ''}`}>
      <a className="project-preview-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`View ${project.name} live site`}><BrowserMockup kind={project.kind} title={project.display} /><span className="preview-open"><MoveUpRight aria-hidden="true" /></span></a>
      <div className="project-card-body"><div className="project-overline"><span>{project.number}</span><span>{project.category}</span></div><div className="project-title-row"><h3>{project.name}</h3><a href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}><ArrowUpRight aria-hidden="true" /></a></div><p>{project.description}</p><div className="project-card-footer"><span className="project-label"><span />{project.label}</span><a href={project.url} target="_blank" rel="noreferrer">Explore project <ArrowUpRight aria-hidden="true" /></a></div></div>
    </article>
  )
}

function ProductIdeas() {
  const requestDemo = (type: string) => {
    window.dispatchEvent(new CustomEvent('swift:brief-type', { detail: type }))
    document.getElementById('brief')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="products" className="product-ideas-section section-wrap" aria-labelledby="products-title">
      <div className="section-heading">
        <div><p className="section-index">03 / BUILD CONCEPTS</p><h2 id="products-title">Good starting points.<br /><em>Shaped around you.</em></h2></div>
        <p>These product directions are available to build. Each one can be adapted to how your business actually works.</p>
      </div>
      <div className="product-grid">
        {buildIdeas.map((idea, index) => <article className="product-card glass-card" key={idea.name}>
          <div className="product-card-head"><span className="product-number">0{index + 1}</span><span className="available-badge"><i />Available to build</span></div>
          <h3>{idea.name}</h3><p>{idea.detail}</p>
          <div className="product-chips">{idea.chips.map((chip) => <span key={chip}>{chip}</span>)}</div>
          <button type="button" onClick={() => requestDemo(idea.name)}>Request a demo <ArrowUpRight aria-hidden="true" /></button>
        </article>)}
      </div>
    </section>
  )
}

function SystemsSection() {
  return (
    <section id="systems" className="systems-section section-wrap" aria-labelledby="systems-title">
      <div className="systems-intro">
        <p className="section-index">02 / UNDER THE HOOD</p>
        <h2 id="systems-title">Software that<br />does the <em>heavy lifting.</em></h2>
        <p>Alongside client work, I build engineering systems for problems that need more than a website.</p>
        <div className="systems-links"><a href="https://michael-olajide-portfolio.vercel.app" target="_blank" rel="noreferrer">Engineering portfolio <ArrowUpRight aria-hidden="true" /></a><a href="https://github.com/Olajide274" target="_blank" rel="noreferrer">GitHub <ArrowUpRight aria-hidden="true" /></a></div>
      </div>
      <div className="systems-terminal glass-card">
        <div className="terminal-header"><span className="terminal-dots"><i /><i /><i /></span><span>SELECTED SYSTEMS</span><span className="terminal-window">●</span></div>
        <div className="terminal-command"><span>$</span> ls ~/selected-systems <span className="terminal-cursor" /></div>
        <div className="system-list">{systems.map((system) => <a className="system-row" href={system.href} target="_blank" rel="noreferrer" key={system.number}><span className="system-index">{system.number}</span><span className="system-content"><strong>{system.name}</strong><span className="system-stack">{system.stack}</span><span className="system-detail">{system.detail}</span></span><span className="system-link" aria-label={system.action}><ArrowUpRight aria-hidden="true" /></span></a>)}</div>
        <div className="terminal-footer"><span><i /> SYSTEMS ONLINE</span><span>KADUNA, NG</span></div>
      </div>
    </section>
  )
}

export function SelectedWork() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.04 })
    const section = document.getElementById('work')
    if (section) observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={`work-content ${visible ? 'is-revealed' : ''}`}>
      <section id="work" className="selected-work section-wrap" aria-labelledby="work-title">
        <div className="section-heading">
          <div><p className="section-index">01 / SELECTED WORK</p><h2 id="work-title">Designed to do<br /><em>something useful.</em></h2></div>
          <p>Digital products with a clear job to do: make it easier to discover, decide, book, buy or get in touch.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => <ProjectCard key={project.number} project={project} featured={index === 0} />)}
        </div>
        <a className="all-work-link" href="https://michael-olajide-portfolio.vercel.app" target="_blank" rel="noreferrer">Explore the engineering portfolio <ArrowUpRight aria-hidden="true" /></a>
      </section>
      <SystemsSection />
      <ProductIdeas />
    </div>
  )
}
