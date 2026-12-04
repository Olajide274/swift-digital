'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { BriefBuilder } from '@/components/brief-builder'
import { SelectedWork } from '@/components/selected-work'
import { ProductShowcase } from '@/components/product-showcase'
import { AboutSection, ConsentNotice, ContactSection, EngineeringSection, FaqSection, HowItWorks, Pricing } from '@/components/site-sections'

const whatsapp = 'https://wa.me/2348165212254?text=Hello%20Swift%20Digital%20Services%2C%20I%27d%20like%20to%20discuss%20a%20website'
const navItems = [{label:'Work',href:'#work'},{label:'Products',href:'#products'},{label:'Engineering',href:'#systems'},{label:'Pricing',href:'#pricing'}]

function Brand() { return <a className="brand" href="#top" aria-label="Swift Digital Services home"><Image src="/swift-mark-512.png" alt="" width={42} height={42} priority/><span><strong>Swift Digital</strong><small>Software company</small></span></a> }

function SiteHeader() {
  const [open,setOpen]=useState(false)
  const toggleRef=useRef<HTMLButtonElement>(null)
  useEffect(()=>{
    if(!open)return
    const focusable=()=>Array.from(document.querySelectorAll<HTMLElement>('.mobile-drawer a, .mobile-drawer button')).filter((item)=>!item.hasAttribute('disabled'))
    const onKey=(event:KeyboardEvent)=>{
      if(event.key==='Escape'){setOpen(false);toggleRef.current?.focus()}
      if(event.key==='Tab'){const items=focusable();if(!items.length)return;if(event.shiftKey&&document.activeElement===items[0]){event.preventDefault();items.at(-1)?.focus()}else if(!event.shiftKey&&document.activeElement===items.at(-1)){event.preventDefault();items[0].focus()}}
    }
    document.addEventListener('keydown',onKey);document.body.style.overflow='hidden';return()=>{document.removeEventListener('keydown',onKey);document.body.style.overflow=''}
  },[open])
  return <header className="site-header"><Brand/><nav className="desktop-nav" aria-label="Main navigation">{navItems.map(item=><a key={item.href} href={item.href}>{item.label}</a>)}</nav><a className="header-cta" href={whatsapp} target="_blank" rel="noreferrer">Let&apos;s talk <ArrowUpRight/></a><button ref={toggleRef} className="menu-toggle" type="button" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="mobile-drawer" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>{open&&<><button className="mobile-backdrop" type="button" aria-label="Close navigation" onClick={()=>setOpen(false)}/><div className="mobile-drawer" id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation"><div className="drawer-top"><Brand/><button className="icon-button" onClick={()=>setOpen(false)} aria-label="Close navigation"><X/></button></div><nav aria-label="Mobile navigation links">{navItems.map((item,index)=><a key={item.href} href={item.href} onClick={()=>setOpen(false)}><span>0{index+1}</span>{item.label}<ArrowUpRight/></a>)}</nav><a className="button button-primary" href="#brief" onClick={()=>setOpen(false)}>Start a project <ArrowRight/></a></div></>}</header>
}

function Hero() {
  const stageRef=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const stage=stageRef.current
    if(!stage||window.matchMedia('(prefers-reduced-motion: reduce)').matches||window.matchMedia('(max-width: 767px)').matches)return
    const move=(event:PointerEvent)=>{const rect=stage.getBoundingClientRect();const x=(event.clientX-rect.left)/rect.width-.5;const y=(event.clientY-rect.top)/rect.height-.5;stage.style.setProperty('--move-x',`${x*8}px`);stage.style.setProperty('--move-y',`${y*8}px`)}
    const reset=()=>{stage.style.setProperty('--move-x','0px');stage.style.setProperty('--move-y','0px')}
    stage.addEventListener('pointermove',move);stage.addEventListener('pointerleave',reset);return()=>{stage.removeEventListener('pointermove',move);stage.removeEventListener('pointerleave',reset)}
  },[])
  return <section className="hero section-wrap" aria-labelledby="hero-title"><div className="hero-copy"><p className="eyebrow">Software company, Kaduna</p><h1 id="hero-title">Websites and software that turn visitors into customers.</h1><p className="hero-description">We build reliable websites and business systems that help customers find, book and buy.</p><div className="hero-actions"><a className="button button-primary" href="#brief">Start a project <ArrowRight/></a><a className="button button-secondary" href={whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowUpRight/></a></div><p className="hero-subline">Websites, web apps and business systems for Nigerian companies.</p></div><div className="hero-visual" ref={stageRef} aria-label="Screenshots of Swift Digital projects"><div className="hero-browser"><div className="browser-chrome"><span className="window-dots"><i/><i/><i/></span><span className="browser-address">engracia-black.vercel.app</span><span className="browser-arrow">↗</span></div><div className="browser-image"><Image src="/work/villa-engracia-desktop.png" alt="Villa Engracia Suites desktop website" fill priority sizes="(max-width: 767px) 100vw, 55vw"/></div></div><div className="hero-phone hero-phone-kace"><Image src="/work/kace-mobile.png" alt="Kacé mobile website" fill sizes="155px"/></div><div className="hero-phone hero-phone-btc"><Image src="/work/btc-essential-mobile.png" alt="BTC Essential mobile storefront" fill sizes="155px"/></div></div></section>
}

function IntroReveal(){const[visible,setVisible]=useState(false);useEffect(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||sessionStorage.getItem('swift-intro-seen'))return;setVisible(true);sessionStorage.setItem('swift-intro-seen','1');const timer=window.setTimeout(()=>setVisible(false),900);return()=>window.clearTimeout(timer)},[]);return visible?<div className="intro-reveal" aria-hidden="true"><span className="intro-s">S</span><span className="intro-d">D</span></div>:null}

export function Portfolio(){return <><IntroReveal/><SiteHeader/><main id="top"><Hero/><SelectedWork/><ProductShowcase/><EngineeringSection/><BriefBuilder/><HowItWorks/><Pricing/><AboutSection/><FaqSection/><ContactSection/></main><footer className="site-footer section-wrap"><Brand/><nav className="footer-links" aria-label="Footer navigation"><a href="#work">Work</a><a href="#products">Products</a><a href="#pricing">Pricing</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/cookies">Cookies</a><a href="mailto:swiftdigitalservices00@gmail.com">Email</a></nav><ConsentNotice/><span className="copyright">© 2026 Swift Digital Services, Kaduna. Building fast and reliable solutions.</span></footer></>}
