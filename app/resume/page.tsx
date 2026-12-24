import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Download } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Resume',
  description:
    'Resume of Ashok Pasala, computer science student working on application security and open source.',
  // Without this the root layout's `alternates.canonical: '/'` is inherited and
  // this page declares itself a duplicate of the homepage, which keeps it out
  // of the index entirely.
  alternates: {
    canonical: '/resume',
  },
  openGraph: {
    title: 'Resume | Ashok Pasala',
    description:
      'Resume of Ashok Pasala, computer science student working on application security and open source.',
    url: 'https://ashokpasala.vercel.app/resume',
    type: 'profile',
  },
}

const resumeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': 'https://ashokpasala.vercel.app/resume#webpage',
  url: 'https://ashokpasala.vercel.app/resume',
  name: 'Resume: Ashok Pasala',
  // Bind this page to the Person entity declared in the root layout so search
  // and generative engines treat the two as one identity rather than two.
  about: { '@id': 'https://ashokpasala.vercel.app/#person' },
  mainEntity: { '@id': 'https://ashokpasala.vercel.app/#person' },
  isPartOf: { '@id': 'https://ashokpasala.vercel.app/#website' },
  inLanguage: 'en',
  dateModified: new Date().toISOString().split('T')[0],
  significantLink: 'https://ashokpasala.vercel.app/resume.pdf',
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ashokpasala.vercel.app' },
      { '@type': 'ListItem', position: 2, name: 'Resume', item: 'https://ashokpasala.vercel.app/resume' },
    ],
  },
}

const GH = 'https://github.com/'
type Item = { name?: string; href?: string; text: string }
const SECTIONS: { title: string; items: Item[] }[] = [
  {
    title: 'Summary',
    items: [
      {
        text: 'Computer science student at VIT-AP University, class of 2028. I build security tools in Python and send security, validation and access-control fixes to open source projects. Looking for internships, part-time work and freelance projects.',
      },
    ],
  },
  {
    title: 'Open source',
    items: [
      {
        name: 'betterleaks #739 (Go)',
        href: GH + 'betterleaks/betterleaks/pull/739',
        text: 'Fixed a secret scanner that skipped unstaged changes saved in a git stash.',
      },
      {
        name: 'soroban-quest #462',
        href: GH + 'JafetCHVDev/soroban-quest/pull/462',
        text: 'Fixed a security lesson that could be passed without a real authorization check.',
      },
      {
        name: 'mimir-markets #1313',
        href: GH + 'mimir-stellar/mimir-markets/pull/1313',
        text: 'Added validation that rejects malformed event cursors. A second fix, #1284, validates stored private invite keys.',
      },
      {
        name: 'AidTraceLabs #477',
        href: GH + 'AidTraceHQ/AidTraceLabs/pull/477',
        text: 'Wrote end-to-end tests for payment import against a real PostgreSQL database, and fixed a bug they exposed.',
      },
    ],
  },
  {
    title: 'Projects',
    items: [
      {
        name: 'DuoGuard (Python)',
        href: GH + 'ashokwebs/duoguard-agent',
        text: 'Static analyser that follows untrusted input to SQL queries, shell commands and file paths. Writes GitLab SAST reports and suggested patches.',
      },
      {
        name: 'unfish (C99, WebAssembly)',
        href: GH + 'ashokwebs/unfish',
        text: 'Programming language with five backends and a differential test suite that fails if their output differs.',
      },
      {
        name: 'LocalLens (Python, FastAPI, MCP)',
        href: GH + 'ashokwebs/locallens',
        text: 'Agent that compares a shop with nearby competitors on Google Maps and cites the data behind each suggested fix.',
      },
    ],
  },
  {
    title: 'Skills',
    items: [
      { name: 'Security', text: 'Static analysis, taint tracking, input validation, security headers, TLS, secret detection, SSRF prevention' },
      { name: 'Languages and tools', text: 'Python, TypeScript, JavaScript, C, SQL, FastAPI, Next.js, PostgreSQL, Docker, Linux, Git' },
    ],
  },
  { title: 'Education', items: [{ name: 'VIT-AP University', text: 'B.Tech, Computer Science and Engineering. Expected graduation: 2028.' }] },
]

export default function ResumePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(resumeJsonLd) }}
      />
    <main className="min-h-screen bg-[#09090b] text-[#fafafa] py-12 px-4 sm:px-6 lg:px-8 font-sans selection:bg-white selection:text-black">
      {/* Top Action Navigation */}
      <div className="max-w-4xl mx-auto mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to homepage</span>
        </Link>

        <div className="flex items-center gap-3">
          <a
            href="/resume.pdf"
            download="Ashok_Pasala_Resume.pdf"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs font-mono uppercase tracking-wider hover:bg-neutral-200 transition-colors shadow-md"
          >
            <Download size={14} />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Resume Document Canvas */}
      <div className="max-w-4xl mx-auto bg-white text-[#0f172a] rounded-2xl shadow-2xl p-8 sm:p-12 md:p-14 font-sans border border-neutral-200/80 print:p-0 print:border-none print:shadow-none print:rounded-none">
        {/* Header */}
        <header className="border-b-2 border-[#0f172a] pb-6 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f172a] uppercase">
              Ashok Pasala
            </h1>
            <p className="text-sm font-semibold text-neutral-700">
              Security and Python Developer (Student)
            </p>
          </div>

          <div className="text-xs font-mono text-neutral-600 space-y-1 md:text-right">
            <div>
              <a href="https://ashokpasala.vercel.app" className="font-semibold text-[#0f172a] hover:underline">
                ashokpasala.vercel.app
              </a>{' '}
              • Andhra Pradesh, India
            </div>
            <div>
              <a href="mailto:hello@norveth.app" className="hover:underline">
                hello@norveth.app
              </a>
            </div>
            <div>
              <a href="https://devpost.com/ashokashishms/" className="hover:underline">
                devpost.com/ashokashishms
              </a>{' '}
              •{' '}
              <a href="https://github.com/ashokwebs" className="hover:underline">
                github.com/ashokwebs
              </a>{' '}
              •{' '}
              <a href="https://linkedin.com/in/ashok-raj-p-1b8539317" className="hover:underline">
                LinkedIn
              </a>
            </div>
          </div>
        </header>

        {SECTIONS.map((sec) => (
          <section key={sec.title} className="mb-6 space-y-3">
            <h2 className="border-b border-neutral-300 pb-1 font-mono text-xs font-bold uppercase tracking-widest">
              {sec.title}
            </h2>
            {sec.items.map((it) => (
              <div key={it.text} className="text-sm leading-relaxed text-neutral-700">
                {it.name && (
                  <h3 className="font-bold text-[#0f172a]">
                    {it.href ? (
                      <a href={it.href} target="_blank" rel="noopener noreferrer" className="underline">
                        {it.name}
                      </a>
                    ) : (
                      it.name
                    )}
                  </h3>
                )}
                <p>{it.text}</p>
              </div>
            ))}
          </section>
        ))}
      </div>
    </main>
    </>
  )
}
