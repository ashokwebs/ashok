import Image from 'next/image'

const HOW = [
  ['Show the failure', 'A security report comes with the input that breaks the system, so you can reproduce it yourself.'],
  ['Tests over promises', 'When I say something works, there is a test that fails if it stops working.'],
]

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl scroll-mt-16 px-4 py-16 sm:px-6 sm:py-24">
      <div className="grid gap-10 md:grid-cols-[16rem_1fr] md:gap-14">
        <div className="relative aspect-[4/5] w-44 overflow-hidden rounded-sm sm:w-56 md:w-full">
          <Image
            src="/ashok.jpeg"
            alt="Portrait of Ashok Pasala"
            fill
            sizes="(max-width: 768px) 224px, 256px"
            className="object-cover grayscale"
          />
        </div>

        <div className="max-w-2xl">
          <h2 className="font-serif text-4xl tracking-tight sm:text-5xl">About</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
            <p>
              I study computer science at VIT-AP University in Andhra Pradesh (class of 2028). I learn by building the
              thing and by reading other people&rsquo;s code closely enough to fix it.
            </p>
            <p>
              Most of my security work is about untrusted input: where it enters, what checks it, and what happens when
              nothing does. DuoGuard, my static analyser, follows that path through Python code. My open source fixes
              cover secret scanning, access control and input validation.
            </p>
            <p>I&rsquo;m early in this field, and I would rather show a merged fix than claim a title.</p>
          </div>

          <h3 className="mt-12 font-mono text-xs uppercase tracking-[0.18em] text-faint">How I work</h3>
          <dl className="mt-5 space-y-5">
            {HOW.map(([t, d]) => (
              <div key={t} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="font-medium text-foreground">{t}</dt>
                <dd className="leading-relaxed text-muted">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
