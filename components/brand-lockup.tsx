'use client'

import Image from 'next/image'

export function BrandLockup({ size = 'standard' }: { size?: 'standard' | 'large' }) {
  return (
    <a className={`brand brand--${size}`} href="#top" aria-label="Swift Digital Services home">
      <Image src="/swift-mark-512.png" alt="" width={size === 'large' ? 44 : 32} height={size === 'large' ? 44 : 32} priority />
      <span className="brand-copy">
        <strong><span>SWIFT DIGITAL </span><span>SERVICES</span></strong>
        <small>Websites and business software</small>
      </span>
    </a>
  )
}
