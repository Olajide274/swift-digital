import { Portfolio } from '@/components/portfolio'
import type { WorkProject } from '@/lib/content'
import { cms } from '@/lib/cms'
import { TOOL_URL } from '@/lib/links'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Swift Digital Services',
  description: 'We build websites and business systems that help your customers find you, book and pay.',
  areaServed: { '@type': 'Country', name: 'Nigeria' },
  address: { '@type': 'PostalAddress', addressLocality: 'Kaduna', addressCountry: 'NG' },
  telephone: '+2348165212254',
  email: 'info@swiftdigitalservices.com.ng',
  url: 'https://swiftdigitalservices.com.ng',
}

export default async function Page() {
  const entries = await cms.getEntries('work')
  const projects: WorkProject[] = entries
    .filter((entry) => entry.data.status === 'published')
    .sort((left, right) => left.data.order - right.data.order)
    .map((entry) => ({
      name: entry.data.title,
      label: entry.data.label,
      description: entry.data.description,
      url: entry.slug === 'swift-digital-quote-tool' ? TOOL_URL : entry.data.url,
      desktop: entry.data.desktop,
      mobile: entry.data.mobile,
      featured: entry.data.featured,
      order: entry.data.order,
    }))

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Portfolio projects={projects} />
    </>
  )
}
