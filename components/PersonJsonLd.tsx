import JsonLd from '@/components/JsonLd'
import { content } from '@/lib/content'
import { SITE_URL } from '@/lib/site-url'

// The home page's JSON-LD (DESIGN.md section 9): one @graph naming the site
// (WebSite), the page (ProfilePage) and the person it is about (Person),
// linked by @id so search engines read them as one entity. Every field comes
// from lib/content.ts (absolute URLs from SITE_URL); never a telephone.

const [locality, country] = content.location.split(',').map((part) => part.trim())
const currentRole = content.experience.find((role) => role.end === 'Present')
const focusAreas = content.skills.find((group) => group.id === 'domains')

const PERSON_ID = `${SITE_URL}/#person`
const WEBSITE_ID = `${SITE_URL}/#website`
const IMAGE = `${SITE_URL}${content.seo.image}`

const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: content.name,
      description: content.seo.description,
      inLanguage: 'en',
      publisher: { '@id': PERSON_ID },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profile-page`,
      url: `${SITE_URL}/`,
      name: content.seo.title,
      description: content.seo.description,
      inLanguage: 'en',
      isPartOf: { '@id': WEBSITE_ID },
      mainEntity: { '@id': PERSON_ID },
      primaryImageOfPage: { '@type': 'ImageObject', url: IMAGE },
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: content.name,
      jobTitle: content.title,
      description: content.seo.description,
      url: SITE_URL,
      image: IMAGE,
      email: `mailto:${content.contact.email}`,
      address: { '@type': 'PostalAddress', addressLocality: locality, addressCountry: country },
      ...(currentRole && { worksFor: { '@type': 'Organization', name: currentRole.company } }),
      alumniOf: content.education.map((entry) => ({ '@type': 'CollegeOrUniversity', name: entry.school })),
      knowsLanguage: content.spokenLanguages,
      ...(focusAreas && { knowsAbout: focusAreas.items }),
      // Profiles only: a WhatsApp chat link is a contact method, not a page
      // about him (and its URL is a phone number).
      sameAs: content.links.map((link) => link.href).filter((href) => !href.startsWith('https://wa.me/')),
    },
  ],
}

export default function PersonJsonLd() {
  return <JsonLd data={graph} />
}
