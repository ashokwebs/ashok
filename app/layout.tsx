import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist_Mono, Inter, Instrument_Serif } from 'next/font/google'
import { CONTACT, NORVETH, PROFILES, SITE } from '@/lib/config'
import { WORK } from '@/components/work'
import './globals.css'

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] })
const mono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })
const serif = Instrument_Serif({
  variable: '--font-serif-display',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
})

const title = 'Ashok Pasala: security and open source'
const description =
  'Computer science student who builds security tools and fixes bugs in open source projects, including a merged fix to the betterleaks secret scanner.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: title, template: '%s | Ashok Pasala' },
  description,
  applicationName: 'Ashok Pasala',
  authors: [{ name: 'Ashok Pasala', url: SITE }],
  creator: 'Ashok Pasala',
  keywords: [
    'Ashok Pasala', 'Ashok Raj Pasala', 'application security', 'open source', 'static analysis',
    'security internship', 'VIT-AP University',
  ],
  verification: { google: 'O0fymhvn25v7YUKhQs7MYjCdNjLKiaJ4-944i_48IG4' },
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: '/', types: { 'text/markdown': '/llms.txt' } },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    title,
    description,
    url: SITE,
    siteName: 'Ashok Pasala',
    locale: 'en_US',
    type: 'profile',
    firstName: 'Ashok',
    lastName: 'Pasala',
    username: 'ashokwebs',
  },
  twitter: { card: 'summary_large_image', title, description, creator: '@ashokfounds' },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0c0c0b',
  width: 'device-width',
  initialScale: 1,
}

const PERSON = `${SITE}/#person`
const ORG = `${SITE}/#norveth`

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': PERSON,
      name: 'Ashok Pasala',
      alternateName: ['Ashok Raj Pasala', 'Ashok Raj P'],
      givenName: 'Ashok',
      familyName: 'Pasala',
      jobTitle: 'Computer science student',
      description,
      url: SITE,
      image: `${SITE}/ashok.jpeg`,
      email: `mailto:${CONTACT.email}`,
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'VIT-AP University', sameAs: 'https://vitap.ac.in' },
      address: { '@type': 'PostalAddress', addressRegion: 'Andhra Pradesh', addressCountry: 'IN' },
      knowsAbout: [
        'Application security', 'Static analysis', 'Secret scanning', 'Input validation',
        'Programming language design', 'Python', 'TypeScript', 'C',
      ],
      sameAs: PROFILES.map((p) => p.href),
    },
    {
      '@type': 'Organization',
      '@id': ORG,
      name: 'Norveth',
      url: NORVETH,
      email: CONTACT.email,
      founder: { '@id': PERSON },
      description: 'Website audit engine built by Ashok Pasala.',
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: SITE,
      name: 'Ashok Pasala',
      inLanguage: 'en',
      publisher: { '@id': PERSON },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE}/#webpage`,
      url: SITE,
      name: title,
      isPartOf: { '@id': `${SITE}/#website` },
      mainEntity: { '@id': PERSON },
      inLanguage: 'en',
    },
    {
      '@type': 'ItemList',
      '@id': `${SITE}/#work`,
      name: 'Selected work by Ashok Pasala',
      itemListElement: WORK.map((w, i) => ({
        '@type': 'CreativeWork',
        position: i + 1,
        name: w.name,
        description: w.summary,
        creator: { '@id': PERSON },
        ...(w.link ? { url: w.link.href } : {}),
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Who is Ashok Pasala?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ashok Pasala (also Ashok Raj Pasala) is a computer science student at VIT-AP University, India, who builds security tools such as DuoGuard and contributes fixes to open source projects including betterleaks.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do I hire Ashok Pasala?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'By email at hello@norveth.app. Ashok is open to security and software internships, part-time work and freelance projects.',
          },
        },
      ],
    },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} ${serif.variable}`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
