'use client'

import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, ChevronDown, ExternalLink } from 'lucide-react'
import { motionTokens } from '@/lib/motion'
import { Reveal } from '@/components/motion'

const projectTypes = ['Business website', 'Online store', 'Hotel Management', 'School Management', 'Clinic & Pharmacy', 'Inventory & POS', 'Church / NGO', 'Real Estate Manager', 'Booking & Appointments', 'Learning Management', 'Custom web app', 'Automation & integration']
const featureOptions = ['WhatsApp booking', 'Online payments', 'Admin dashboard', 'Customer accounts', 'Inventory tracking', 'Reporting', 'Mobile-first design', 'Google Business Profile']

function StepProgress({ step }: { step: number }) {
  return <ol className="brief-progress" aria-label={`Step ${step} of 4`} style={{ '--step-progress': `${(step - 1) / 3}` } as CSSProperties}>
    {['Project', 'Features', 'Brief', 'Contact'].map((label, index) => <li className={step === index + 1 ? 'active' : step > index + 1 ? 'complete' : ''} key={label}><span>{step > index + 1 ? <Check aria-hidden="true" /> : `0${index + 1}`}</span><span>{label}</span></li>)}
  </ol>
}

export function BriefBuilder() {
  const [step, setStep] = useState(1)
  const [travelDirection, setTravelDirection] = useState(1)
  const reduceMotion = useReducedMotion()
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
    email.trim() ? `Email: ${email.trim()}.` : '',
  ].filter(Boolean).join(' '), [name, projectType, features, description, timeline, budget, phone, email])

  const recap = [
    `Project type: ${projectType}`,
    `Features: ${features.length ? features.join(', ') : 'None selected'}`,
    `Project details: ${description}`,
    ...(timeline ? [`Timeline: ${timeline}`] : []),
    ...(budget ? [`Budget range: ${budget}`] : []),
  ]

  function toggleFeature(feature: string) {
    setFeatures((current) => current.includes(feature) ? current.filter((item) => item !== feature) : [...current, feature])
  }

  function nextStep() {
    if (step === 1 && !projectType) { setError('Choose the closest project type to continue.'); return }
    if (step === 3 && !description.trim()) { setError('Add a short description so we know where to start.'); return }
    setError('')
    setTravelDirection(1)
    setStep((current) => Math.min(4, current + 1))
  }

  function previousStep() {
    setError('')
    setTravelDirection(-1)
    setStep((current) => Math.max(1, current - 1))
  }

  function canSendBrief() {
    if (!name.trim() || phone.trim().length < 7) {
      setError('Add your name and a valid phone number before sending your brief.')
      return false
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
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
    window.location.href = `mailto:info@swiftdigitalservices.com.ng?subject=${encodeURIComponent('Project brief — ' + (projectType || 'New project'))}&body=${encodeURIComponent(summary)}`
  }

  return (
    <Reveal as="section" id="brief" className="brief-section section-wrap" aria-labelledby="brief-title">
      <Reveal className="brief-heading" staggerGroup><Reveal as="h2" id="brief-title">Start a project</Reveal><Reveal as="p">Answer a few questions and prepare your project brief.</Reveal></Reveal>
      <Reveal className="brief-layout" delay={80}>
        <StepProgress step={step} />
        <div className="brief-form-panel glass-card">
          <AnimatePresence mode="wait" initial={false}>
          <m.div key={step} className="brief-step" aria-live="polite" initial={{ opacity: 0, x: reduceMotion ? 0 : travelDirection * 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: reduceMotion ? 0 : -travelDirection * 24 }} transition={{ duration: reduceMotion ? motionTokens.duration.fast : motionTokens.duration.step, ease: motionTokens.ease }}>
            {step === 1 && <div className="brief-question"><p className="step-label">STEP 01 — STARTING POINT</p><h3>What are you looking to build?</h3><p className="step-hint">Pick the closest fit. We can refine the details together.</p><div className="choice-grid">{projectTypes.map((type) => <button className={`choice-button ${projectType === type ? 'selected' : ''}`} type="button" key={type} onClick={() => { setProjectType(type); setError('') }} aria-pressed={projectType === type}><span>{type}</span><span className="choice-check"><Check aria-hidden="true" /></span></button>)}</div></div>}
            {step === 2 && <div className="brief-question"><p className="step-label">STEP 02 — THE DETAILS</p><h3>Which features matter?</h3><p className="step-hint">Choose any that feel useful. You can change these later.</p><div className="feature-grid">{featureOptions.map((feature) => <button className={`feature-chip ${features.includes(feature) ? 'selected' : ''}`} type="button" key={feature} onClick={() => toggleFeature(feature)} aria-pressed={features.includes(feature)}><span className="feature-check"><Check aria-hidden="true" /></span>{feature}</button>)}</div></div>}
            {step === 3 && <div className="brief-question"><p className="step-label">STEP 03 — THE BIG PICTURE</p><h3>Describe exactly what you want.</h3><p className="step-hint">What should the experience help your customers or team do?</p><label className="brief-label" htmlFor="brief-description">Your project in a few sentences</label><textarea id="brief-description" className="brief-textarea" rows={5} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="For example: customers should be able to browse rooms, see prices and request a booking on WhatsApp." /><div className="brief-select-row"><label className="brief-field"><span>When would you like to start?</span><span className="select-wrap"><select value={timeline} onChange={(event) => setTimeline(event.target.value)}><option value="">Select a timeline</option><option>As soon as possible</option><option>Within 1–2 months</option><option>In 3 months or later</option><option>Flexible</option></select><ChevronDown aria-hidden="true" /></span></label><label className="brief-field"><span>Budget range (optional)</span><span className="select-wrap"><select value={budget} onChange={(event) => setBudget(event.target.value)}><option value="">Prefer to discuss</option><option>Under ₦150,000</option><option>₦150,000–₦350,000</option><option>₦350,000–₦550,000</option><option>₦550,000 and above</option></select><ChevronDown aria-hidden="true" /></span></label></div></div>}
            {step === 4 && <div className="brief-question"><p className="step-label">STEP 04 — LET&apos;S TALK</p><h3>How can we reach you?</h3><p className="step-hint">Your brief is ready. Add your details and choose how to send it.</p><div className="brief-contact-grid"><label className="brief-field"><span>Your name</span><input autoComplete="name" required value={name} onChange={(event) => setName(event.target.value)} placeholder="Name" /></label><label className="brief-field"><span>Phone number</span><input autoComplete="tel" type="tel" required value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="0816 521 2254" /></label><label className="brief-field brief-email-field"><span>Email address</span><input autoComplete="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></label></div><label className="consent-check"><input type="checkbox" checked={consent} onChange={(event) => { setConsent(event.target.checked); setError('') }} /><span>I agree to the <a href="/privacy" target="_blank" rel="noreferrer">Privacy Policy</a> for handling my project details.</span></label><ul className="brief-recap" aria-label="Your project choices">{recap.map((item) => <li key={item}>{item}</li>)}</ul></div>}
          </m.div>
          </AnimatePresence>
          {error && <p className="brief-error" role="alert">{error}</p>}
          <div className="brief-navigation">
            {step > 1 ? <button type="button" className="brief-back" onClick={previousStep}><ArrowLeft aria-hidden="true" />Back</button> : <span />}
            {step < 4 ? <button type="button" className="button button-primary brief-next" onClick={nextStep}>Continue <ArrowRight aria-hidden="true" /></button> : <div className="brief-send-actions"><button type="button" className="button button-primary" onClick={sendToWhatsApp}>Send on WhatsApp <ArrowRight aria-hidden="true" /></button><button type="button" className="brief-email-button" onClick={sendByEmail}>Send by email <ExternalLink aria-hidden="true" /></button></div>}
          </div>
        </div>
      </Reveal>
    </Reveal>
  )
}
