import Link from 'next/link'

const pages = {
  privacy: { title: 'Privacy Policy', sections: [
    ['Introduction and who we are', 'Swift Digital Services is a software company based in Kaduna, Nigeria. Contact us at swiftdigitalservices00@gmail.com.'],
    ['Information we collect', 'We collect information you provide through project enquiries, basic technical data, and cookie preferences.'],
    ['Why we collect it', 'We use this information to respond to enquiries, deliver agreed services, maintain security and understand site usage only when analytics is permitted.'],
    ['Legal basis', 'Depending on context, we process information based on consent, contract or legitimate interest under the Nigeria Data Protection Act 2023.'],
    ['Who we share data with', 'We share information only with service providers needed to host, deliver or support a project, such as hosting, email, analytics, payment or messaging providers.'],
    ['Data retention', 'We keep information only as long as needed for its purpose or applicable obligations.'],
    ['Security measures', 'We use reasonable technical and organisational safeguards; no internet transmission can be guaranteed completely secure.'],
    ['Your rights', 'You may request access, correction or deletion, object to processing, withdraw consent, or complain to the Nigeria Data Protection Commission. We will respond to privacy requests sent to us.'],
    ['International transfers', 'Some providers may process data outside Nigeria; we rely on applicable safeguards and provider terms.'],
    ['Children', 'Our site is not directed to children and we do not knowingly collect children’s personal data.'],
    ['Changes to this policy', 'We may update this policy as our services change.'],
    ['Data requests', 'Email us at swiftdigitalservices00@gmail.com for privacy requests.'],
  ] },
  terms: { title: 'Terms & Conditions', sections: [
    ['Acceptance', 'Using this site does not create a service contract. A written project agreement between you and us governs commissioned work.'],
    ['Services and scope', 'We agree deliverables, exclusions and milestones in writing before work begins.'],
    ['Quotes, deposits and payments', 'We provide scope-specific quotes. We agree payment stages and due dates in writing.'],
    ['Timelines and client responsibilities', 'Timelines depend on your timely access to content, decisions, approvals and required third-party services.'],
    ['Revisions and change requests', 'We define included revisions and out-of-scope changes in the project agreement.'],
    ['Intellectual property', 'We describe ownership and transfer of project-specific deliverables in the written agreement, subject to agreed payment.'],
    ['Third-party services', 'Third-party platforms and services are governed by their own terms and availability.'],
    ['Confidentiality', 'You and we should protect non-public information shared for the project.'],
    ['Warranties and disclaimers', 'We deliver work as described in the agreed scope; we provide this site without a guarantee of uninterrupted availability.'],
    ['Limitation of liability', 'We record any applicable limitations in the project agreement and interpret them under applicable law.'],
    ['Termination', 'We agree termination terms and payment for completed work in the project contract.'],
    ['Governing law', 'These terms are governed by the laws of the Federal Republic of Nigeria. You and we should first discuss disputes in good faith.'],
    ['Contact', 'Email us at swiftdigitalservices00@gmail.com.'],
  ] },
  cookies: { title: 'Cookie Policy', sections: [
    ['What cookies are', 'Cookies are small files stored by your browser to remember preferences or support site functionality. We use them to keep core features working and remember your choices.'],
    ['Cookie categories', 'We use essential cookies for core features. Analytics and marketing cookies remain off unless you choose to enable them.'],
    ['Cookie table', 'swift-consent | Remember your choice | Essential preference | Until cleared or updated | Swift Digital Services'],
    ['Change your preferences', 'Use the Manage cookie preferences control in the footer to update your choice.'],
    ['Clear cookies', 'You can clear site data in your browser privacy settings. The exact steps vary between Chrome, Safari, Firefox and Edge.'],
  ] },
} as const

type LegalPageProps = { type: keyof typeof pages }
export function LegalPage({ type }: LegalPageProps) {
  const page = pages[type]
  return <main className="legal-page section-wrap"><Link href="/" className="legal-back">← Swift Digital Services</Link><header><p className="section-index">SWIFT DIGITAL SERVICES / LEGAL</p><h1>{page.title}</h1><p>Last updated: December 2026</p></header><div className="legal-layout"><nav className="legal-toc" aria-label="On this page"><strong>On this page</strong>{page.sections.map(([title], i)=><a key={title} href={`#section-${i+1}`}>{String(i+1).padStart(2, '0')} &nbsp; {title}</a>)}</nav><article className="legal-content">{page.sections.map(([title, copy], i)=><section id={`section-${i+1}`} key={title}><h2>{String(i+1).padStart(2, '0')}. {title}</h2>{type === 'cookies' && title === 'Cookie table' ? <div className="cookie-table-wrap"><table><thead><tr><th>Cookie name</th><th>Purpose</th><th>Type</th><th>Duration</th><th>Provider</th></tr></thead><tbody><tr><td>swift-consent</td><td>Remembers your cookie preferences</td><td>Local storage preference</td><td>Until cleared or updated</td><td>Swift Digital Services</td></tr></tbody></table></div> : <p>{copy}</p>}</section>)}<p className="legal-note">Review with a qualified legal professional before launch.</p><Link href="/" className="text-link">Return to Swift Digital <span aria-hidden="true">→</span></Link></article></div></main>
}
