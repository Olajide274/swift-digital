'use client'

import Image from 'next/image'
import { useEffect, useState, type ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Code2, Database, MessageCircle, ShieldCheck, Workflow } from 'lucide-react'

const capabilities = ['Business websites', 'Web apps and internal tools', 'Management systems', 'E-commerce', 'Dashboards and reporting', 'WhatsApp automation', 'APIs and integrations', 'Payments', 'Hotel and school systems', 'CRM, HR and payroll', 'Marketplaces and PWA']
const standards = [
  ['Authentication & access', 'Accounts and role permissions shaped around the people using your system.'],
  ['Input validation', 'Validate user input at boundaries and handle errors clearly.'],
  ['Secure connections', 'Use HTTPS and keep credentials out of the codebase.'],
  ['Backups & recovery', 'Plan data backups and recovery around the service being built.'],
  ['Performance', 'Keep pages lean and responsive across everyday devices.'],
  ['Accessibility', 'Keyboard support, semantic structure and readable contrast.'],
]
const faqs = [
  ['How long does a website take?', 'A few weeks is a useful starting point. Timing depends on the number of pages, how quickly content is ready and review speed.'],
  ['What information do you need?', 'A short business brief, your services and prices, photos or brand assets, and one person who can review decisions.'],
  ['Is a domain or hosting required?', 'No. We will explain the options and give you guidance before anything is purchased.'],
  ['Can content be updated after launch?', 'Yes. We can agree which content areas you can update, and we will include a walkthrough.'],
  ['How do payments work?' , 'Scope, price and payment stages are agreed in writing before work begins.'],
  ['Who owns the code?', 'Ownership and any third-party or licensed components are set out in the project agreement. Once agreed payments are complete, project-specific deliverables transfer as described there.'],
  ['How is customer data protected?', 'We use sensible access controls, secure connections and careful handling of project information. The exact safeguards depend on the system and are documented before launch.']
]

function SectionTitle({ index, title, copy }: { index: string; title: ReactNode; copy: string }) {
  return <div className="section-heading"><div><p className="section-index">{index}</p><h2>{title}</h2></div><p>{copy}</p></div>
}

export function CapabilityExplorer() {
  const [active, setActive] = useState('All work')
  const filters = ['All work', 'Websites', 'Systems', 'Commerce', 'Automation']
  const groups: Record<string, string[]> = {
    'All work': capabilities,
    Websites: ['Business websites', 'Hotel and school websites', 'Landing pages', 'Portfolio and campaign sites'],
    Systems: ['Web apps and internal tools', 'Management systems', 'Dashboards and reporting', 'CRM, HR and payroll'],
    Commerce: ['E-commerce', 'Inventory and POS', 'Marketplaces', 'Payments'],
    Automation: ['WhatsApp automation', 'APIs and integrations', 'Booking workflows', 'Reporting automation'],
  }
  return <section className="section-wrap capabilities-section" id="capabilities" aria-labelledby="capabilities-title"><SectionTitle index="03 / CAPABILITIES" title={<>From first click to <em>daily operations.</em></>} copy="A practical range of digital products, shaped around what your business needs to do."/><div className="filter-row" role="group" aria-label="Filter capabilities">{filters.map((filter) => <button type="button" className={`filter-chip ${active === filter ? 'is-active' : ''}`} key={filter} aria-pressed={active === filter} onClick={() => setActive(filter)}>{filter}</button>)}</div><ul className="capability-list">{groups[active].map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul><div className="service-strip"><span>Business websites</span><span>WhatsApp booking & ordering</span><span>Google Business Profile & local search setup</span><span>Web apps & internal tools</span><span>Care plans</span></div></section>
}

export function SystemsAndArchitecture() {
  return <><section className="section-wrap systems-section" id="systems" aria-labelledby="systems-title"><SectionTitle index="04 / UNDER THE HOOD" title={<>Engineering with <em>intent.</em></>} copy="A few systems and case studies built beyond the storefront."/><div className="systems-terminal glass-card"><div className="terminal-head"><span className="mock-dots"><i/><i/><i/></span><span>~/selected-systems</span><span>PUBLIC WORK</span></div><div className="terminal-list"><a href="https://github.com/Olajide274/trade-escrow-protocol" target="_blank" rel="noreferrer"><span className="terminal-prompt">$</span><strong>Trade Escrow Protocol</strong><small>Go · gRPC · PostgreSQL · Redis · Paystack webhooks · audit log</small><ArrowUpRight /></a><div><span className="terminal-prompt">$</span><strong>WayTrust</strong><small>Waybill escrow for motor-park clerks · Go · Next.js</small></div><a href="https://check-am-kappa.vercel.app" target="_blank" rel="noreferrer"><span className="terminal-prompt">$</span><strong>CheckAm</strong><small>Lost and stolen phone checker · Next.js · PostgreSQL</small><ArrowUpRight /></a><a href="https://github.com/Olajide274/1860-travels-erp-case-study" target="_blank" rel="noreferrer"><span className="terminal-prompt">$</span><strong>1860 Travels ERP</strong><small>Travel operations case study</small><ArrowUpRight /></a></div><div className="terminal-links"><a href="https://michael-olajide-portfolio.vercel.app" target="_blank" rel="noreferrer">Engineering portfolio <ArrowUpRight /></a><a href="https://github.com/Olajide274" target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a></div></div></section><section className="section-wrap architecture-section" id="architecture" aria-labelledby="architecture-title"><SectionTitle index="05 / ARCHITECTURE" title={<>A clear path through <em>the stack.</em></>} copy="The right layers make a product easier to secure, maintain and extend."/><div className="architecture-flow glass-card" role="img" aria-label="Architecture flow from customer to edge, application, API, database and supporting services"><div><Code2/><span>Customer</span></div><b aria-hidden="true">→</b><div><Workflow/><span>CDN / Edge</span></div><b aria-hidden="true">→</b><div><Code2/><span>Next.js app</span></div><b aria-hidden="true">→</b><div><Workflow/><span>API layer</span></div><b aria-hidden="true">→</b><div><Database/><span>Database / Auth</span></div><b aria-hidden="true">→</b><div><ShieldCheck/><span>Payments / Email / WhatsApp</span></div></div><p className="architecture-caption">Each project uses only the services its real workflow calls for.</p></section></>
}

export function ProcessAndStandards() {
 const steps = [['01', 'Talk on WhatsApp', 'Tell us what your business needs.'], ['02', 'See a preview', 'We share the direction before the full build.'], ['03', 'Build & review', 'We shape the details together.'], ['04', 'Launch & support', 'We launch with a clear support plan.']]
 return <><section className="section-wrap process-section" id="process" aria-labelledby="process-title"><SectionTitle index="06 / HOW IT WORKS" title={<>Small steps. <em>Clear progress.</em></>} copy="A collaborative four-step process, from the first conversation through launch."/><div className="process-grid">{steps.map(([number, title, copy])=><article className="glass-card process-card" key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section><section className="section-wrap standards-section" id="standards" aria-labelledby="standards-title"><SectionTitle index="07 / ENGINEERING & SECURITY" title={<>Built for <em>real use.</em></>} copy="These are the fundamentals we bring to every build."/><div className="standards-grid">{standards.map(([title, copy], i)=><article className="glass-card standard-card" key={title}><span>0{i+1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section></>
}

export function Pricing() {
 const plans = [['Landing Page','₦150,000','Single page','WhatsApp button','Mobile-first','Google-ready basics'],['Business Website','₦350,000','Multi-page','WhatsApp booking / ordering','Google Business Profile setup','Gallery, menu, rooms or products'],['Custom System','₦550,000','Admin dashboard','Bookings, stock or inventory','User accounts','Built to your workflow']]
 return <section className="section-wrap pricing-section" id="pricing" aria-labelledby="pricing-title"><SectionTitle index="08 / PRICING" title={<>Clear starting points. <em>Thoughtful scope.</em></>} copy="These figures help start the conversation. Final pricing depends on what the work needs to do."/><div className="pricing-grid">{plans.map(([name, price, ...features], i)=><article className={`glass-card price-card ${i===1?'price-card-featured':''}`} key={name}>{i===1&&<span className="most-chosen">Most chosen</span>}<p className="price-kicker">0{i+1} / PROJECT START</p><h3>{name}</h3><p className="price-value">from <strong>{price}</strong></p><ul>{features.map(f=><li key={f}><Check aria-hidden="true"/>{f}</li>)}</ul><a className="text-link" href="#brief">Discuss this option <ArrowRight aria-hidden="true"/></a></article>)}</div><p className="pricing-note">Domain and hosting guidance included. Final price depends on scope.</p></section>
}

export function FounderFaqContact() {
 return <><section className="section-wrap founder-section" id="founder" aria-labelledby="founder-title"><div className="founder-photo"><Image src="/images/michael-olajide-david-clear.png" alt="Michael Olajide David, founder of Swift Digital Services" width={220} height={220} /></div><div className="founder-copy"><p className="section-index">09 / THE PERSON BEHIND THE WORK</p><h2 id="founder-title">Michael Olajide David</h2><p className="founder-role">Founder, full-stack developer, Kaduna</p><p>Michael Olajide David is the founder of Swift Digital Services and a full-stack developer based in Kaduna. His background is a BSc in Physics with Electronics from AFIT, and he leads the engineering on every build.</p><div className="founder-links"><a href="https://www.linkedin.com/in/michael-olajide-david-b27859383" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight/></a><a href="https://github.com/Olajide274" target="_blank" rel="noreferrer">GitHub <ArrowUpRight/></a><a href="https://michael-olajide-portfolio.vercel.app" target="_blank" rel="noreferrer">Engineering portfolio <ArrowUpRight/></a></div></div></section><section className="section-wrap faq-section" id="faq" aria-labelledby="faq-title"><SectionTitle index="10 / FAQ" title={<>Good questions, <em>straight answers.</em></>} copy="A few useful details before we talk about your project."/><div className="faq-list">{faqs.map(([question, answer])=><details key={question}><summary>{question}<ChevronDown aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></section><section className="section-wrap contact-section" id="contact" aria-labelledby="contact-title"><div className="contact-copy"><p className="section-index">11 / CONTACT</p><h2 id="contact-title">Tell us what you&apos;re <em>building.</em></h2><p>Share a little about your project and we&apos;ll reply with scope and a quote.</p><a className="button button-primary" href="https://wa.me/2348165212254?text=Hello%20Swift%20Digital%20Services%2C%20I%27d%20like%20to%20discuss%20a%20website"><MessageCircle/> Chat on WhatsApp</a></div><div className="contact-details"><a href="tel:+2348165212254"><span>PHONE</span>0816 521 2254</a><a href="mailto:swiftdigitalservices00@gmail.com"><span>EMAIL</span>swiftdigitalservices00@gmail.com</a><p><span>LOCATION</span>Kaduna, Nigeria. Working with clients across Nigeria.</p></div></section></>
}

export function ConsentNotice() {
 const [open, setOpen] = useState(false)
 const [choice, setChoice] = useState<'all'|'essential'|'custom'|null>(null)
 const [visible, setVisible] = useState(false)
 const [analytics, setAnalytics] = useState(false)
 const [marketing, setMarketing] = useState(false)
 useEffect(() => {
   try {
     const saved = window.localStorage.getItem('swift-consent')
     if (saved) {
       const parsed = JSON.parse(saved) as { choice?: 'all'|'essential'|'custom'; analytics?: boolean; marketing?: boolean }
       setChoice(parsed.choice ?? 'essential')
       setAnalytics(Boolean(parsed.analytics))
       setMarketing(Boolean(parsed.marketing))
     } else {
       const timer = window.setTimeout(() => setVisible(true), 1000)
       return () => window.clearTimeout(timer)
     }
   } catch {
     window.localStorage.removeItem('swift-consent')
     const timer = window.setTimeout(() => setVisible(true), 1000)
     return () => window.clearTimeout(timer)
   }
 }, [])
 const save = (next: 'all'|'essential'|'custom') => { const value = { choice: next, analytics: next==='all'||(next==='custom'&&analytics), marketing: next==='all'||(next==='custom'&&marketing), timestamp: new Date().toISOString(), version: 1 }; window.localStorage.setItem('swift-consent', JSON.stringify(value)); setChoice(next); setOpen(false) }
 return <>{visible&&!choice&&<aside className="consent-banner" aria-label="Cookie preferences"><p>We use essential cookies to make this site work. With your permission we also use analytics cookies to understand how it is used.</p><div><button onClick={()=>save('all')}>Accept all</button><button onClick={()=>save('essential')}>Essential only</button><button onClick={()=>setOpen(true)}>Customize</button></div></aside>}{open&&<div className="consent-backdrop" role="presentation" onMouseDown={(event)=>{if(event.target===event.currentTarget)setOpen(false)}}><section className="consent-dialog" role="dialog" aria-modal="true" aria-labelledby="consent-title"><button className="consent-close" onClick={()=>setOpen(false)} aria-label="Close preferences">×</button><p className="section-index">COOKIE PREFERENCES</p><h2 id="consent-title">Choose what you allow</h2><label><span><strong>Essential</strong><small>Required for core site features</small></span><input type="checkbox" checked disabled aria-label="Essential cookies always on"/></label><label><span><strong>Analytics</strong><small>Helps understand how the site is used</small></span><input type="checkbox" checked={analytics} onChange={e=>setAnalytics(e.target.checked)}/></label><label><span><strong>Marketing</strong><small>Off unless you choose to enable it</small></span><input type="checkbox" checked={marketing} onChange={e=>setMarketing(e.target.checked)}/></label><button className="button button-primary" onClick={()=>save('custom')}>Save preferences</button></section></div>}<button className="manage-consent" onClick={()=>setOpen(true)}>Manage cookie preferences</button></>
}
