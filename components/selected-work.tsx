'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { browserAddress } from '@/lib/links'
import { Reveal } from '@/components/motion'
import type { WorkProject } from '@/lib/content'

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

export function SelectedWork({ projects }: { projects: WorkProject[] }) {
  const featured = projects.find((project) => project.featured) ?? projects[0]
  const others = projects.filter((project) => project !== featured)
  if (!featured) return null

  return <Reveal as="section" id="work" className="section-wrap work-section" aria-labelledby="work-title">
    <div className="section-heading"><Reveal as="h2" id="work-title">Selected work</Reveal><Reveal as="p">Websites and software built to help people discover, decide, book and buy.</Reveal></div>
    <Reveal as="article" className="work-featured project-card motion-card" direction="left">
      <div className="work-copy"><span className="project-label">{featured.label}</span><h3>{featured.name}</h3><p>{featured.description}</p><a className="text-link" href={featured.url} target="_blank" rel="noreferrer">Visit site <ArrowUpRight aria-hidden="true" /></a></div>
      <a className="featured-visual" href={featured.url} target="_blank" rel="noreferrer" aria-label={`Visit ${featured.name} at ${browserAddress(featured.url)}`}>
        <BrowserFrame src={featured.desktop} url={featured.url} alt={`${browserAddress(featured.url)} — ${featured.name} homepage`} />
        {featured.mobile && <BrowserFrame src={featured.mobile} url={featured.url} alt={`${browserAddress(featured.url)} — ${featured.name} mobile homepage`} mobile />}
      </a>
    </Reveal>
    <Reveal className="work-grid motion-grid">{others.map((project, index) => <Reveal as="article" direction="grid" className="project-card work-tile" key={project.name} >
      <a className="tile-visual" href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name} at ${browserAddress(project.url)}`}><BrowserFrame src={project.desktop} url={project.url} alt={`${browserAddress(project.url)} — ${project.name} homepage screenshot`} />{project.mobile && <BrowserFrame src={project.mobile} url={project.url} alt={`${browserAddress(project.url)} — ${project.name} mobile homepage screenshot`} mobile />}</a>
      <div className="tile-copy"><span className="project-label">{project.label}</span><h3>{project.name}</h3><p>{project.description}</p><a className="text-link" href={project.url} target="_blank" rel="noreferrer">Visit site <ArrowUpRight aria-hidden="true" /></a></div>
    </Reveal>)}</Reveal>
  </Reveal>
}
