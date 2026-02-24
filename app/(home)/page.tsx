import Link from 'next/link';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
import ParticleBackground from './ParticleBackground';
import TypingHeroTitle from './TypingHeroTitle';
import { source } from '@/lib/source';

function getLatestPosts(limit = 3) {
  const posts = source
    .getPages()
    .filter((page) => page.data.type === 'blog' || page.data.type === 'ctf')
    .sort((a, b) => {
      const aTime = a.data.publishedAt ? new Date(a.data.publishedAt).getTime() : 0;
      const bTime = b.data.publishedAt ? new Date(b.data.publishedAt).getTime() : 0;
      return bTime - aTime;
    });

  return posts.slice(0, limit);
}

export default function HomePage() {
  const latestPosts = getLatestPosts(3);

  return (
    <div className="snap-container">
      <ParticleBackground />

      {/* ── Hero ── */}
      <section className="snap-section relative z-10 flex flex-col items-center justify-center px-6 text-center">
        <TypingHeroTitle />
        <div className="absolute bottom-12 flex flex-col items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-fd-muted-foreground">
            Scroll to explore
          </span>
          <ChevronDown className="scroll-indicator size-5 text-fd-muted-foreground" />
        </div>
      </section>

      {/* ── Whoami ── */}
      <section className="snap-section relative z-10 flex items-center">
        <div className="mx-auto max-w-3xl px-6">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-fd-primary">
            Whoami
          </p>
          <h2 className="text-3xl font-bold leading-snug sm:text-4xl">
            CTF Player - Lead @NETSoS CSUI
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-fd-muted-foreground">
            I&apos;m a CTF player and lead at NETSoS CSUI, focused on local
            competitions and practical blockchain challenges. In my spare time, I
            review and audit smart contracts as a hands-on way to improve my
            understanding of vulnerabilities, attack paths, and defensive patterns.
          </p>
        </div>
      </section>

      {/* ── Latest Posts ── */}
      <section className="snap-section relative z-10 flex items-center">
        <div className="mx-auto max-w-4xl px-6">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-fd-primary">
            Latest Posts
          </p>
          {latestPosts.length > 0 ? (
            <div className="grid gap-4">
              {latestPosts.map((post) => (
                <Link
                  key={post.url}
                  href={post.url}
                  className="block rounded-2xl border border-fd-border bg-fd-background/60 p-6 backdrop-blur-sm transition-colors hover:border-fd-primary"
                >
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-fd-muted-foreground">
                    {(post.data.type ?? 'post').toUpperCase()}
                    {post.data.publishedAt ? ` • ${post.data.publishedAt}` : ''}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold leading-snug sm:text-3xl">
                    {post.data.title}
                  </h2>
                  {post.data.description ? (
                    <p className="mt-3 text-base leading-relaxed text-fd-muted-foreground">
                      {post.data.description}
                    </p>
                  ) : null}
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-fd-border bg-fd-background/60 p-7 text-fd-muted-foreground backdrop-blur-sm">
              No posts yet.
            </div>
          )}
        </div>
      </section>

      {/* ── Contact ── */}
      <section className="snap-section relative z-10 flex flex-col items-center justify-center px-6 text-center">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-fd-primary">
            Let&apos;s have a chat!
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Find me across the chain
          </h2>
          <p className="mt-4 text-fd-muted-foreground">
            Always open to chat and collaboration.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://github.com/XxymbolL"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill"
            >
              <Github className="size-4" /> GitHub
            </a>
            <a href="mailto:rifqy.kurniawan1703@gmail.com" className="contact-pill">
              <Mail className="size-4" /> Email
            </a>
            <a
              href="https://www.linkedin.com/in/rifqy-pradipta-kurniawan/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill"
            >
              <Linkedin className="size-4" /> LinkedIn
            </a>
          </div>
        </div>

        {/* Inline footer at the bottom of the contact snap section */}
        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-fd-border px-6 py-6 text-sm text-fd-muted-foreground">
          <span>xymbol © {new Date().getFullYear()}</span>
          <span>
            Powered by{' '}
            <a
              href="https://fumadocs.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-fd-foreground"
            >
              Fumadocs
            </a>
          </span>
        </div>
      </section>
    </div>
  );
}
