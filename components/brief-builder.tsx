'use client'

import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronDown, ExternalLink } from 'lucide-react'

const projectTypes = ['Business website', 'Online store', 'Hotel Management', 'School Management', 'Clinic & Pharmacy', 'Inventory & POS', 'Church / NGO', 'Real Estate Manager', 'Booking & Appointments', 'Learning Management', 'Custom web app', 'Automation & integration']
const featureOptions = ['WhatsApp booking', 'Online payments', 'Admin dashboard', 'Customer accounts', 'Inventory tracking', 'Reporting', 'Mobile-first design', 'Google Business Profile']

function StepProgress({ step }: { step: number }) {
  return <ol className="brief-progress" aria-label={`Step ${step} of 4`}>{['Project type', 'Features', 'Describe it', 'Your details'].map((label, index) => <li className={step === index + 1 ? 'active' : step > index + 1 ? 'complete' : ''} key={label}><span>{step > index + 1 ? <Check aria-hidden="true"/> : `0${index + 1}`}</span><span>{label}</span></li>)}</ol>
}

function BriefSummary({ projectType, features, description, timeline }: { projectType: string; features: string[]; description: string; timeline: string }) {
  const [expanded, setExpanded] = useState(false)
  useEffect(() => { setExpanded(window.innerWidth > 767) }, [])
  const missing = <span className="summary-missing">Not chosen yet</span>
  return <details className="brief-summary" open={expanded} onToggle={(event) => setExpanded(event.currentTarget.open)}><summary><strong>Your brief</strong><ChevronDown aria-hidden="true"/></summary><div className="summary-detail"><span>Project type</span><strong>{projectType || missing}</strong></div><div className="summary-detail"><span>Features</span>{features.length ? <div className="summary-chips">{features.map(feature => <span key={feature}>{feature}</span>)}</div> : missing}</div><div className="summary-detail"><span>Timeline</span><strong>{timeline || missing}</strong></div><div className="summary-detail"><span>Description</span><p>{description || missing}</p></div><p className="summary-note">I&apos;ll review this and reply with scope and a quote.</p></details>
}

export function BriefBuilder() {
  const [step, setStep] = useState(1)
  const [projectType, setProjectType] = useState('')
  const [features, setFeatures] = useState<string[]>([])
  const [description, setDescription] = useState('')
  const [timeline, setTimeline] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const selectType = (event: Event) => {
      const customEvent = event as CustomEvent<string>
      const matchingType = projectTypes.find(type => type.toLowerCase() === customEvent.detail.toLowerCase())
      if (matchingType) setProjectType(matchingType)
    }
    window.addEventListener('swift:brief-type', selectType)
    return () => window.removeEventListener('swift:brief-type', selectType)
  }, [])

  const summary = useMemo(() => [
    `Hello Swift Digital Services, I’m ${name || '[name]'}.`,
    `I’m interested in a ${projectType || 'new project'}.`,
    features.length ? `Features: ${features.join(', ')}.` : '',
    description ? `What I need: ${description}.` : '',
    timeline ? `Timeline: ${timeline}.` : '',
    phone ? `Phone: ${phone}.` : '',
    email ? `Email: ${email}.` : '',
  ].filter(Boolean).join(' '), [name, projectType, features, description, timeline, phone, email])

  function toggleFeature(feature: string) { setFeatures(current => current.includes(feature) ? current.filter(item => item !== feature) : [...current, feature]) }
  function nextStep() {
    if (step === 1 && !projectType) { setError('Choose a project type to continue.'); return }
    if (step === 3 && !description.trim()) { setError('Add a short description to continue.'); return }
    setError(''); setStep(current => Math.min(4, current + 1))
  }
  function previousStep() { setError(''); setStep(current => Math.max(1, current - 1)) }
  function canSendBrief() {
    if (!name.trim() || phone.trim().length < 7) { setError('Add your name and a valid phone number before sending your brief.'); return false }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Enter a valid email address or leave that field blank.'); return false }
    if (!consent) { setError('Please agree to the privacy notice before sending your brief.'); return false }
    setError(''); return true
  }
  function sendToWhatsApp() { if (canSendBrief()) window.open(`https://wa.me/2348165212254?text=${encodeURIComponent(summary)}`, '_blank', 'noopener,noreferrer') }
  function sendByEmail() { if (canSendBrief()) window.location.href = `mailto:swiftdigitalservices00@gmail.com?subject=${encodeURIComponent('Project brief — ' + (projectType || 'New project'))}&body=${encodeURIComponent(summary)}` }

  return <section id="brief" className="brief-section section-wrap" aria-labelledby="brief-title"><div className="brief-heading"><p className="section-index">START A PROJECT</p><h2 id="brief-title">Start a project</h2><p>Share the project details to receive a scope and quote.</p></div><div className="brief-layout"><div className="brief-form-panel"><StepProgress step={step}/><div className="brief-step" aria-live="polite">
    {step === 1 && <div className="brief-question"><p className="step-label">STEP 01</p><h3>Project type</h3><p className="step-hint">Choose the closest match. We can refine the scope later.</p><div className="choice-grid">{projectTypes.map(type => <button className={`choice-button ${projectType === type ? 'selected' : ''}`} type="button" key={type} onClick={() => { setProjectType(type); setError('') }} aria-pressed={projectType === type}><span>{type}</span><span className="choice-check"><Check aria-hidden="true"/></span></button>)}</div></div>}
    {step === 2 && <div className="brief-question"><p className="step-label">STEP 02</p><h3>Features</h3><p className="step-hint">Select any features you need.</p><div className="feature-grid">{featureOptions.map(feature => <label className={`feature-chip ${features.includes(feature) ? 'selected' : ''}`} key={feature}><input type="checkbox" checked={features.includes(feature)} onChange={() => toggleFeature(feature)}/><span className="feature-check"><Check aria-hidden="true"/></span>{feature}</label>)}</div></div>}
    {step === 3 && <div className="brief-question"><p className="step-label">STEP 03</p><h3>Describe it</h3><p className="step-hint">Tell me what the site or system should help people do.</p><label className="brief-label" htmlFor="brief-description">Project description</label><textarea id="brief-description" className="brief-textarea" rows={6} value={description} onChange={event => setDescription(event.target.value)} placeholder="Tell me exactly what you want built"/></div>}
    {step === 4 && <div className="brief-question"><p className="step-label">STEP 04</p><h3>Your details</h3><p className="step-hint">Add contact details and a preferred timeline.</p><div className="brief-contact-grid"><label className="brief-field"><span>Your name</span><input autoComplete="name" required value={name} onChange={event => setName(event.target.value)} placeholder="Name"/></label><label className="brief-field"><span>Phone number</span><input autoComplete="tel" type="tel" required value={phone} onChange={event => setPhone(event.target.value)} placeholder="0816 521 2254"/></label><label className="brief-field brief-email-field"><span>Email address</span><input autoComplete="email" type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="you@example.com"/></label><label className="brief-field brief-timeline-field"><span>Timeline</span><span className="select-wrap"><select value={timeline} onChange={event => setTimeline(event.target.value)}><option value="">Select a timeline</option><option>As soon as possible</option><option>Within 1–2 months</option><option>In 3 months or later</option><option>Flexible</option></select><ChevronDown aria-hidden="true"/></span></label></div><label className="consent-check"><input type="checkbox" checked={consent} onChange={event => { setConsent(event.target.checked); setError('') }}/><span>I agree to the <a href="/privacy" target="_blank" rel="noreferrer">Privacy Policy</a> for handling my project details.</span></label></div>}
    </div>{error && <p className="brief-error" role="alert">{error}</p>}<div className="brief-navigation">{step > 1 ? <button type="button" className="brief-back" onClick={previousStep}><ArrowLeft aria-hidden="true"/>Back</button> : <span/>}{step < 4 ? <button type="button" className="button button-primary brief-next" onClick={nextStep}>Continue <ArrowRight aria-hidden="true"/></button> : <div className="brief-send-actions"><button type="button" className="button button-primary" onClick={sendToWhatsApp}>Send on WhatsApp <ArrowRight aria-hidden="true"/></button><button type="button" className="brief-email-button" onClick={sendByEmail}>Send by email <ExternalLink aria-hidden="true"/></button></div>}</div></div><BriefSummary projectType={projectType} features={features} description={description} timeline={timeline}/></div><p className="brief-footnote">No pressure. We&apos;ll confirm the scope, timeline and final price together.</p></section>
}
