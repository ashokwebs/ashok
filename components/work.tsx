import { ArrowUpRight } from 'lucide-react'
import { NORVETH } from '@/lib/config'

type Item = {
  name: string
  kind: string
  year: string
  summary: string
  details: string[]
  stack: string
  link?: { href: string; label: string }
  article?: string
  note?: string
}

export const WORK: Item[] = [
  {
    name: 'betterleaks',
    kind: 'Open source contribution, merged',
    year: '2026',
    summary:
      'betterleaks finds leaked secrets in code and git history. It skipped unstaged changes saved with git stash, so a stashed secret was missed while the scan still reported itself complete. I fixed that.',
    details: ['Tests cover staged, unstaged and untracked changes, older stashes and a damaged stash reference.'],
    stack: 'Go · Git internals',
    link: { href: 'https://github.com/betterleaks/betterleaks/pull/739', label: 'Pull request #739' },
    article: '/writing/betterleaks-git-stash',
  },
  {
    name: 'DuoGuard',
    kind: 'Static security analyser',
    year: '2026',
    summary:
      'Parses Python into a syntax tree and follows untrusted input to risky calls such as SQL queries, shell commands and file paths.',
    details: ['Writes GitLab SAST reports and suggested patches.', 'Runs from the command line or as an MCP server.'],
    stack: 'Python',
    link: { href: 'https://github.com/ashokwebs/duoguard-agent', label: 'Source' },
  },
  {
    name: 'Stellar ecosystem fixes',
    kind: 'Open source contributions, merged',
    year: '2026',
    summary:
      'Validation, access-control and test fixes across several projects built on Stellar.',
    details: [
      'soroban-quest: an access-control lesson could be passed without a real authorization check.',
      'mimir-markets: malformed event cursors and malformed stored invite keys are now rejected.',
      'AidTraceLabs: migrations stop when two settings point at different databases.',
    ],
    stack: 'TypeScript · JavaScript · PostgreSQL',
    link: {
      href: 'https://github.com/search?q=author%3Aashokwebs+is%3Apr+is%3Amerged+-user%3Aashokwebs&type=pullrequests',
      label: 'All merged pull requests',
    },
  },
  {
    name: 'Norveth',
    kind: 'Website audit engine',
    year: '2026',
    summary:
      'Renders a site in Chromium and checks security headers, TLS, Core Web Vitals and WCAG 2.1 issues.',
    details: ['Fixed checks produce the findings. The language model only explains them.'],
    stack: 'Python · FastAPI · Playwright · Next.js',
    link: { href: NORVETH, label: 'norveth.app' },
  },
  {
    name: 'unfish',
    kind: 'Programming language',
    year: '2026',
    summary: 'A language, runtime and compiler in zero-dependency C99, with five execution backends.',
    details: [
      'Backends: tree-walking interpreter, stack VM, register VM, ahead-of-time compiler to C, and WebAssembly.',
      'A differential test suite runs programs across backends and fails if their output differs.',
    ],
    stack: 'C99 · WebAssembly',
    link: { href: 'https://github.com/ashokwebs/unfish', label: 'Source' },
  },
  {
    name: 'Understanding Is Not Observable',
    kind: 'Research paper, co-authored',
    year: 'Draft',
    summary:
      'A 36-page paper on measurement theory for brain-to-brain interfaces: what you can and cannot conclude about understanding from the signals you can record.',
    details: [],
    stack: 'Theory · ML',
  },
]

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-5xl scroll-mt-16 px-4 py-16 sm:px-6 sm:py-24">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-baseline">
        <h2 className="font-serif text-4xl tracking-tight sm:text-5xl">Selected work</h2>
        <p className="max-w-sm text-sm text-faint">Merged fixes first, then things I built.</p>
      </div>

      <ol className="mt-12 space-y-16 sm:mt-16 sm:space-y-20">
        {WORK.map((item, i) => (
          <li key={item.name} className="grid gap-4 md:grid-cols-[9rem_1fr] md:gap-10">
            <div className="flex items-baseline gap-3 font-mono text-xs text-faint md:flex-col md:gap-1">
              <span>{String(i + 1).padStart(2, '0')}</span>
              {item.year && <span>{item.year}</span>}
            </div>
            <article className="max-w-2xl">
              <h3 className="font-serif text-3xl leading-tight tracking-tight">{item.name}</h3>
              <p className="mt-1 text-sm text-accent">{item.kind}</p>
              <p className="mt-4 text-lg leading-relaxed text-foreground/90">{item.summary}</p>
              {item.details.length > 0 && (
                <ul className="mt-4 space-y-2 text-muted">
                  {item.details.map((d) => (
                    <li key={d} className="relative pl-5 leading-relaxed before:absolute before:left-0 before:text-faint before:content-['–']">
                      {d}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-faint">
                <span>{item.stack}</span>
                {item.link && (
                  <a href={item.link.href} target="_blank" rel="noopener" className="link inline-flex items-center gap-1 text-foreground">
                    {item.link.label} <ArrowUpRight size={12} aria-hidden />
                  </a>
                )}
                {item.article && (
                  <a href={item.article} className="link text-foreground">
                    Write-up
                  </a>
                )}
                {item.note && <span>{item.note}</span>}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
