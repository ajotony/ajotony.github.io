import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { getNotes } from "@/lib/notes";

export const dynamicParams = false;

// A static export needs at least one path, so a placeholder is used until the first note exists.
export function generateStaticParams() {
  const notes = getNotes();
  return notes.length ? notes.map((n) => ({ slug: n.slug })) : [{ slug: "none" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const note = getNotes().find((n) => n.slug === slug);
  return note ? { title: note.title, description: note.summary } : { robots: { index: false } };
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = getNotes().find((n) => n.slug === slug);
  if (!note) notFound();
  return (
    <main id="main" className="mx-auto max-w-2xl px-5 py-12">
      <p className="mb-2 font-mono text-sm text-muted">{note.date}</p>
      <h1 className="mb-6 text-3xl font-semibold tracking-tight">{note.title}</h1>
      {/* Notes are your own files in this repository, so their HTML is trusted. */}
      <div className="note" dangerouslySetInnerHTML={{ __html: marked.parse(note.body) as string }} />
      <p className="mt-10"><a className="link" href="/#writing">All writing</a></p>
    </main>
  );
}
