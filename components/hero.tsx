import { ArrowUpRight } from 'lucide-react'
import { CONTACT, GITHUB } from '@/lib/config'

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-5xl px-4 pb-8 pt-16 sm:px-6 sm:pb-12 sm:pt-24">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
        Security &amp; open source · Computer science student, India
      </p>

      <h1 className="mt-6 max-w-4xl font-serif text-[2.6rem] leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
        I find where software trusts the wrong input, and send the <em className="text-accent">fix</em>.
      </h1>

      <div className="mt-8 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
        <p>
          I&rsquo;m Ashok Pasala, a computer science student at VIT-AP University. I build security tools in Python and
          fix bugs in open source projects, including the secret scanner betterleaks.
        </p>
        <p>I&rsquo;m looking for security and software internships, part-time work and freelance projects.</p>
      </div>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
        <a
          href={GITHUB}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 font-medium text-background transition-colors hover:bg-accent"
        >
          See my code on GitHub <ArrowUpRight size={16} aria-hidden />
        </a>
        <a href="/writing/betterleaks-git-stash" className="link px-1 text-center text-muted sm:text-left">
          Read how I fixed a secret scanner
        </a>
        <a href={`mailto:${CONTACT.email}`} className="link px-1 text-center font-mono text-sm text-faint sm:text-left">
          {CONTACT.email}
        </a>
      </div>
    </section>
  )
}
