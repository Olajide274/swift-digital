'use client'

import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronDown, ExternalLink, Sparkles } from 'lucide-react'

const projectTypes = ['Business website', 'Online store', 'Hotel Management', 'School Management', 'Clinic & Pharmacy', 'Inventory & POS', 'Church / NGO', 'Real Estate Manager', 'Booking & Appointments', 'Learning Management', 'Custom web app', 'Automation & integration']
const featureOptions = ['WhatsApp booking', 'Online payments', 'Admin dashboard', 'Customer accounts', 'Inventory tracking', 'Reporting', 'Mobile-first design', 'Google Business Profile']
const estimateByType: Record<string, string> = {
  'Business website': '₦350,000',
  'Online store': '₦350,000',
  'Hotel Management': '₦550,000',
  'School Management': '₦550,000',
  'Clinic & Pharmacy': '₦550,000',
  'Inventory & POS': '₦550,000',
  'Church / NGO': '₦550,000',
  'Real Estate Manager': '₦550,000',
  'Booking & Appointments': '₦350,000',
  'Learning Management': '₦550,000',
  'Custom web app': '₦550,000',
  'Automation & integration': '₦550,000',
}

function StepProgress({ step }: { step: number }) {
  return <ol className="brief-progress" aria-label={`Step ${step} of 4`}>
    {['Project', 'Features', 'Brief', 'Contact'].map((label, index) => <li className={step === index + 1 ? 'active' : step > index + 1 ? 'complete' : ''} key={label}><span>{step > index + 1 ? <Check aria-hidden="true" /> : `0${index + 1}`}</span><span>{label}</span></li>)}
  </ol>
}

function LiveSummary({ projectType, features, description, timeline }: { projectType: string; features: string[]; description: string; timeline: string }) {
  return <aside className="brief-summary glass-card" aria-label="Live project summary">
    <div className="summary-head"><span><Sparkles aria-hidden="true" /> PROJECT SUMMARY</span><span className="summary-live"><i /> LIVE</span></div>
    <div className="summary-preview">
      <div className="summary-browser"><span /><span /><span /></div>
      <div className="summary-site"><span className="summary-site-brand">SWIFT / DIGITAL</span><span className="summary-site-heading">{projectType || 'Your next big idea'}</span><span className="summary-site-line" /><span className="summary-site-button">LET&apos;S BEGIN <ArrowRight aria-hidden="true" /></span></div>
    </div>
    <div className="summary-detail"><span>PROJECT TYPE</span><strong>{projectType || 'Choose a starting point'}</strong></div>
    <div className="summary-detail"><span>FEATURES</span><strong>{features.length ? `${features.length} selected` : 'Add the essentials'}</strong></div>
    <div className="summary-detail"><span>TIMELINE</span><strong>{timeline || 'To be discussed'}</strong></div>
    {description && <p className="summary-description">“{description.slice(0, 105)}{description.length > 105 ? '…' : ''}”</p>}
    <div className="summary-estimate"><span>INDICATIVE STARTING FROM</span><strong>{estimateByType[projectType] || 'Choose a project type'}</strong><small>Final price depends on scope.</small></div>
  </aside>
}

export function BriefBuilder() {
  const [step, setStep] = useState(1)
  const [projectType, setProjectType] = useState('')
  const [features, setFeatures] = useState<string[]>([])
  const [description, setDescription] = useState('')
  const [timeline, setTimeline] = useState('')
  const [budget, setBudget] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const selectType = (event: Event) => {
      const customEvent = event as CustomEvent<string>
      const matchingType = projectTypes.find((type) => type.toLowerCase() === customEvent.detail.toLowerCase())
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
    budget ? `Budget range: ${budget}.` : '',
    phone ? `Phone: ${phone}.` : '',
    email ? `Email: ${email}.` : '',
  ].filter(Boolean).join(' '), [name, projectType, features, description, timeline, budget, phone, email])

  function toggleFeature(feature: string) {
    setFeatures((current) => current.includes(feature) ? current.filter((item) => item !== feature) : [...current, feature])
  }

  function nextStep() {
    if (step === 1 && !projectType) { setError('Choose the closest project type to continue.'); return }
    if (step === 3 && !description.trim()) { setError('Add a short description so I know where to start.'); return }
    setError('')
    setStep((current) => Math.min(4, current + 1))
  }

  function previousStep() {
    setError('')
    setStep((current) => Math.max(1, current - 1))
  }

  function canSendBrief() {
    if (!name.trim() || phone.trim().length < 7) {
      setError('Add your name and a valid phone number before sending your brief.')
      return false
    }
    if (email && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
      setError('Enter a valid email address or leave that field blank.')
      return false
    }
    if (!consent) {
      setError('Please agree to the privacy notice before sending your brief.')
      return false
    }
    setError('')
    return true
  }

  function sendToWhatsApp() {
    if (!canSendBrief()) return
    window.open(`https://wa.me/2348165212254?text=${encodeURIComponent(summary)}`, '_blank', 'noopener,noreferrer')
  }

  function sendByEmail() {
    if (!canSendBrief()) return
    window.location.href = `mailto:swiftdigitalservices00@gmail.com?subject=${encodeURIComponent('Project brief — ' + (projectType || 'New project'))}&body=${encodeURIComponent(summary)}`
  }

  return (
    <section id="brief" className="brief-section section-wrap" aria-labelledby="brief-title">
      <div className="brief-heading"><p className="section-index">04 / TELL ME WHAT YOU NEED</p><h2 id="brief-title">A few good questions.<br /><em>A better first step.</em></h2><p>Tell me what you have in mind. Your answers shape the project summary as you go.</p></div>
      <div className="brief-layout">
        <div className="brief-form-panel glass-card">
          <StepProgress step={step} />
          <div className="brief-step" aria-live="polite">
            {step === 1 && <div className="brief-question"><p className="step-label">STEP 01 — STARTING POINT</p><h3>What are you looking to build?</h3><p className="step-hint">Pick the closest fit. We can refine the details together.</p><div className="choice-grid">{projectTypes.map((type) => <button className={`choice-button ${projectType === type ? 'selected' : ''}`} type="button" key={type} onClick={() => { setProjectType(type); setError('') }} aria-pressed={projectType === type}><span>{type}</span><span className="choice-check"><Check aria-hidden="true" /></span></button>)}</div></div>}
            {step === 2 && <div className="brief-question"><p className="step-label">STEP 02 — THE DETAILS</p><h3>Which features matter?</h3><p className="step-hint">Choose any that feel useful. You can change these later.</p><div className="feature-grid">{featureOptions.map((feature) => <button className={`feature-chip ${features.includes(feature) ? 'selected' : ''}`} type="button" key={feature} onClick={() => toggleFeature(feature)} aria-pressed={features.includes(feature)}><span className="feature-check"><Check aria-hidden="true" /></span>{feature}</button>)}</div></div>}
            {step === 3 && <div className="brief-question"><p className="step-label">STEP 03 — THE BIG PICTURE</p><h3>Describe exactly what you want.</h3><p className="step-hint">What should the experience help your customers or team do?</p><label className="brief-label" htmlFor="brief-description">Your project in a few sentences</label><textarea id="brief-description" className="brief-textarea" rows={5} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="For example: customers should be able to browse rooms, see prices and request a booking on WhatsApp." /><div className="brief-select-row"><label className="brief-field"><span>When would you like to start?</span><span className="select-wrap"><select value={timeline} onChange={(event) => setTimeline(event.target.value)}><option value="">Select a timeline</option><option>As soon as possible</option><option>Within 1–2 months</option><option>In 3 months or later</option><option>Flexible</option></select><ChevronDown aria-hidden="true" /></span></label><label className="brief-field"><span>Budget range (optional)</span><span className="select-wrap"><select value={budget} onChange={(event) => setBudget(event.target.value)}><option value="">Prefer to discuss</option><option>Under ₦150,000</option><option>₦150,000–₦350,000</option><option>₦350,000–₦550,000</option><option>₦550,000 and above</option></select><ChevronDown aria-hidden="true" /></span></label></div></div>}
            {step === 4 && <div className="brief-question"><p className="step-label">STEP 04 — LET&apos;S TALK</p><h3>Where can I reach you?</h3><p className="step-hint">Your brief is ready. Add your details and choose how to send it.</p><div className="brief-contact-grid"><label className="brief-field"><span>Your name</span><input autoComplete="name" required value={name} onChange={(event) => setName(event.target.value)} placeholder="Name" /></label><label className="brief-field"><span>Phone number</span><input autoComplete="tel" type="tel" required value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="0816 521 2254" /></label><label className="brief-field brief-email-field"><span>Email address</span><input autoComplete="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></label></div><label className="consent-check"><input type="checkbox" checked={consent} onChange={(event) => { setConsent(event.target.checked); setError('') }} /><span>I agree to the <a href="/privacy" target="_blank" rel="noreferrer">Privacy Policy</a> for handling my project details.</span></label></div>}
          </div>
          {error && <p className="brief-error" role="alert">{error}</p>}
          <div className="brief-navigation">
            {step > 1 ? <button type="button" className="brief-back" onClick={previousStep}><ArrowLeft aria-hidden="true" />Back</button> : <span />}
            {step < 4 ? <button type="button" className="button button-primary brief-next" onClick={nextStep}>Continue <ArrowRight aria-hidden="true" /></button> : <div className="brief-send-actions"><button type="button" className="button button-primary" onClick={sendToWhatsApp}>Send via WhatsApp <ArrowRight aria-hidden="true" /></button><button type="button" className="brief-email-button" onClick={sendByEmail}>Send by email <ExternalLink aria-hidden="true" /></button></div>}
          </div>
        </div>
        <LiveSummary projectType={projectType} features={features} description={description} timeline={timeline} />
      </div>
      <p className="brief-footnote">No pressure. We&apos;ll confirm the scope, timeline and final price together.</p>
    </section>
  )
}
