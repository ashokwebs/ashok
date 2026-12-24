import type { Metadata } from 'next'
import Link from 'next/link'

const title = 'The secret that git stash hid from a secret scanner'
const description =
  'Why betterleaks missed secrets in unstaged stashed changes, how git stores a stash, and the fix that was merged.'
const PATH = '/writing/betterleaks-git-stash'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  openGraph: { title, description, url: PATH, type: 'article', publishedTime: '2026-12-25' },
}

const GRAPH = `*   5fee5ec WIP on main: d88159c base
|\\
| * 71be665 index on main: d88159c base
|/
* d88159c base`

const RUN = `# before the fix
no leaks found          (2 commits scanned, exit 0)

# after the fix
leaks found: 1          (3 commits scanned, exit 1)`

const Code = ({ children }: { children: string }) => (
  <pre className="overflow-x-auto rounded-sm border border-rule p-4 font-mono text-sm leading-relaxed text-foreground">
    {children}
  </pre>
)
const H = ({ children }: { children: string }) => (
  <h2 className="pt-6 font-serif text-3xl tracking-tight text-foreground">{children}</h2>
)

export default function Post() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24">
      <Link href="/" className="link text-sm text-muted">
        Ashok Pasala
      </Link>
      <h1 className="mt-8 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 font-mono text-xs text-faint">25 December 2026 · Go, Git internals</p>

      <div className="mt-10 space-y-5 text-lg leading-relaxed text-muted">
        <p>
          betterleaks scans git history for leaked secrets. If you pasted a token into a tracked file and ran{' '}
          <code>git stash</code>, it could miss that token and still tell you the repository was clean. I fixed this in{' '}
          <a className="link text-foreground" href="https://github.com/betterleaks/betterleaks/pull/739">
            pull request #739
          </a>
          . Tim Haines found and reported the bug in{' '}
          <a className="link text-foreground" href="https://github.com/betterleaks/betterleaks/issues/738">
            issue #738
          </a>
          .
        </p>

        <H>A stash is a merge commit</H>
        <p>
          Git has no special object for a stash. It saves your working tree as an ordinary commit with two parents: HEAD,
          and a second commit holding whatever you had staged. This is a repository with one commit and one stash:
        </p>
        <Code>{GRAPH}</Code>
        <p>
          Anything that decides what a commit is by counting its parents will call the top one a merge.
        </p>

        <H>Why the scanner skipped it</H>
        <p>
          Skipping merges is a sensible default. The changes in a normal merge already exist in the commits being merged,
          so reading them again wastes time and repeats findings. A stash breaks that assumption: its unstaged changes
          exist nowhere else. The scanner skipped the only copy.
        </p>
        <p>
          Staged changes were still found, because the index commit has one parent. That made the gap easy to overlook.
        </p>

        <H>The fix</H>
        <p>
          The scanner now remembers which commits are stashes. The latest is the target of <code>refs/stash</code>, and
          older ones come from its reflog when reflogs are included. Those commits are scanned even though they look like
          merges. Real merges are still skipped.
        </p>
        <p>
          The obvious approach was to compare each stash with its first parent. That would report staged changes twice,
          once from the index commit and once from the stash. Instead, the scan reads only lines that none of the
          stash&rsquo;s parents has.
        </p>
        <p>
          One edge case mattered: a damaged stash reference must not break a scan that never reads the stash. A test covers
          that, along with staged, unstaged and untracked changes.
        </p>

        <H>Before and after</H>
        <p>I built both versions and ran them on the same repository, with a fake Slack token in the stash:</p>
        <Code>{RUN}</Code>

        <H>What to take from it</H>
        <p>
          A false &ldquo;clean&rdquo; is worse than an error, because nobody investigates it. When a scanner skips
          something for speed, check that the data really does exist somewhere else.
        </p>
        <p>
          If you use stashes, remember that they are commits. A secret in one stays in your repository until the stash is
          dropped and git cleans it up. If a real secret was exposed, rotate it.
        </p>
      </div>
    </main>
  )
}
