import Link from 'next/link';
import type { Metadata } from 'next';
import { source } from '@/lib/source';
import { DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/page';

function getCtfWriteups() {
  return source
    .getPages()
    .filter(
      (page) =>
        page.data.type === 'ctf' &&
        page.slugs[0] === 'ctf' &&
        page.slugs.length > 1,
    )
    .sort((a, b) => {
      const aTime = a.data.publishedAt ? new Date(a.data.publishedAt).getTime() : 0;
      const bTime = b.data.publishedAt ? new Date(b.data.publishedAt).getTime() : 0;
      return bTime - aTime;
    });
}

export default function CtfIndexPage() {
  const writeups = getCtfWriteups();

  return (
    <DocsPage full>
      <DocsTitle>CTF writeups</DocsTitle>
      <DocsDescription>List of my past CTFs</DocsDescription>
      <div className="mt-6 grid gap-4">
        {writeups.length > 0 ? (
          writeups.map((post) => (
            <Link
              key={post.url}
              href={post.url}
              className="block rounded-2xl border border-fd-border bg-fd-card p-5 transition-colors hover:border-fd-primary"
            >
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fd-muted-foreground">
                CTF
                {post.data.publishedAt ? ` • ${post.data.publishedAt}` : ''}
                {post.data.difficulty ? ` • ${post.data.difficulty}` : ''}
              </p>
              <h2 className="mt-2 text-xl font-semibold">{post.data.title}</h2>
              {post.data.description ? (
                <p className="mt-2 text-sm text-fd-muted-foreground">
                  {post.data.description}
                </p>
              ) : null}
            </Link>
          ))
        ) : (
          <div className="rounded-2xl border border-fd-border bg-fd-card p-5 text-sm text-fd-muted-foreground">
            No CTF writeups yet.
          </div>
        )}
      </div>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return [{}];
}

export const metadata: Metadata = {
  title: 'CTF writeups',
  description: 'List of my past CTFs',
};
