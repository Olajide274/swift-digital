'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { browserAddress, TOOL_URL, VILLA_URL } from '@/lib/links'
import { Reveal } from '@/components/motion'

const projects = [
  { name: 'Villa Engracia Suites', label: 'Client project', description: 'Boutique hotel in Kaduna with room reservations, gallery, rooftop bar, dining and directions.', url: VILLA_URL, desktop: '/work/villa-engracia-desktop.png', mobile: '/work/villa-engracia-mobile.png' },
  { name: 'Kacé', label: 'Demo build', description: 'Collection-led tailoring brand with a shortlist and a request-a-design flow.', url: 'https://kace-demo.vercel.app', desktop: '/work/kace-desktop.png' },
  { name: 'Kaduna Homes', label: 'Demo build', description: 'Rental marketplace concept connecting owners, tenants and verified contractors.', url: 'https://kadunahomes.vercel.app', desktop: '/work/kaduna-homes-desktop.png' },
  { name: 'BTC Essential', label: 'Demo build', description: 'Online store with category filters, quick view, cart and pay-on-delivery checkout.', url: 'https://btc-essential.vercel.app', desktop: '/work/btc-essential-desktop.png' },
  { name: 'Swift Digital Quote Tool', label: 'Own product', description: 'Questionnaire with a live website preview and a tailored price range.', url: TOOL_URL, desktop: '/work/quote-tool-desktop.png' },
]

function BrowserFrame({ src, alt, url, mobile = false }: { src: string; alt: string; url: string; mobile?: boolean }) {
  const [loaded, setLoaded] = useState(false)
  const markLoaded = () => setLoaded(true)
  return <div className={mobile ? 'phone-frame' : 'browser-frame'}>
    {mobile ? <Image src={src} alt={alt} fill sizes="150px" className={`load-fade${loaded ? ' image-loaded' : ''}`} onLoad={markLoaded} /> : <>
      <div className="browser-chrome"><span className="window-dots"><i /><i /><i /></span><span className="browser-address">{browserAddress(url)}</span><span className="browser-arrow">↗</span></div>
      <div className="browser-image"><Image src={src} alt={alt} fill sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 760px" className={`load-fade${loaded ? ' image-loaded' : ''}`} onLoad={markLoaded} /></div>
    </>}
  </div>
}

export function SelectedWork() {
  const [featured, ...others] = projects
  return <Reveal as="section" id="work" className="section-wrap work-section" aria-labelledby="work-title">
    <div className="section-heading"><Reveal as="p" className="eyebrow">SELECTED WORK</Reveal><Reveal as="h2" id="work-title">Selected work</Reveal><Reveal as="p">Websites and software built to help people discover, decide, book and buy.</Reveal></div>
    <Reveal as="article" className="work-featured project-card">
      <div className="work-copy"><span className="project-label">{featured.label}</span><h3>{featured.name}</h3><p>{featured.description}</p><a className="text-link" href={featured.url} target="_blank" rel="noreferrer">Visit site <ArrowUpRight aria-hidden="true" /></a></div>
      <a className="featured-visual" href={featured.url} target="_blank" rel="noreferrer" aria-label={`Visit ${featured.name} at ${browserAddress(featured.url)}`}>
        <BrowserFrame src={featured.desktop} url={featured.url} alt={`${browserAddress(featured.url)} — Villa Engracia Suites homepage`} />
        <BrowserFrame src={featured.mobile!} url={featured.url} alt={`${browserAddress(featured.url)} — Villa Engracia Suites mobile homepage`} mobile />
      </a>
    </Reveal>
    <Reveal className="work-grid" staggerGroup>{others.map((project, index) => <Reveal as="article" className="project-card work-tile" key={project.name} >
      <a className="tile-visual" href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name} at ${browserAddress(project.url)}`}><BrowserFrame src={project.desktop} url={project.url} alt={`${browserAddress(project.url)} — ${project.name} homepage screenshot`} /></a>
      <div className="tile-copy"><span className="project-label">{project.label}</span><h3>{project.name}</h3><p>{project.description}</p><a className="text-link" href={project.url} target="_blank" rel="noreferrer">Visit site <ArrowUpRight aria-hidden="true" /></a></div>
    </Reveal>)}</Reveal>
  </Reveal>
}
