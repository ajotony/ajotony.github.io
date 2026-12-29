import { Fragment, type CSSProperties } from "react";
import Script from "next/script";
import { Mail } from "lucide-react";
import { ExternalLink } from "@/components/ExternalLink";
import { ReleaseFilm } from "@/components/ReleaseFilm";
import { Section } from "@/components/Section";
import { SystemPanel } from "@/components/SystemPanel";
import { credentials, roles, skills } from "@/content/experience";
import { facts, principles, site, whatIDo } from "@/content/site";
import { moreCode, systems } from "@/content/systems";
import { more, needs, stories } from "@/content/work";
import { getNotes } from "@/lib/notes";

const failures = [
  { label: "kill the server", run: "monitoring:dead" },
  { label: "turn password login back on", run: "hardening:password" },
  { label: "push a broken test", run: "release:badtest" },
  { label: "lose the database", run: "secrets:lose" },
];

export default function Home() {
  const notes = getNotes();
  return (
    <main id="main" className="mx-auto max-w-4xl px-5">
      <div className="py-14 md:py-24">
        <p className="mb-4 font-mono text-sm text-muted">{site.name} · {site.title} · {site.location}</p>
        <h1 className="mb-5 max-w-2xl text-4xl leading-[1.1] font-semibold tracking-tight text-balance md:text-5xl">
          {site.headline.split(" ").map((w, i) => (
            <Fragment key={i}><span className="word" style={{ "--w": i } as CSSProperties}>{w}</span> </Fragment>
          ))}
        </h1>
        <p className="rise mb-7 max-w-xl text-lg text-muted" style={{ "--at": "600ms" } as CSSProperties}>{site.intro}</p>
        <div className="rise flex flex-wrap items-center gap-x-6 gap-y-3" style={{ "--at": "720ms" } as CSSProperties}>
          <a href="#work" className="button-solid">See the work</a>
          <a href="/resume/" className="button-line" data-resume>Resume</a>
          <ExternalLink href={site.github}>GitHub</ExternalLink>
          <ExternalLink href={site.linkedin}>LinkedIn</ExternalLink>
          <a className="link" href={`mailto:${site.email}`}>Email</a>
        </div>
        <ReleaseFilm />
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-6 md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} data-reveal>
              <dt className="text-2xl font-semibold tracking-tight">{f.value}</dt>
              <dd className="text-sm text-muted">{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Section id="work" title="Selected work">
        <p className="mb-8 max-w-prose text-muted">The problem, the choice and what changed. Names and business details are left out.</p>
        <div className="space-y-14">
          {stories.map((c) => (
            <article key={c.title} id={c.id} data-reveal className="border-b border-line pb-12 last:border-0 last:pb-0">
              <h3 className="mb-4 text-xl font-semibold tracking-tight md:text-2xl">{c.title}</h3>
              {c.compare && (
                <figure className="compare" aria-label="Deployment time: hours before, minutes after">
                  <div><span>Before · systemd</span><i className="slow" /><b>hours</b></div>
                  <div><span>After · containers</span><i className="fast" /><b>minutes</b></div>
                </figure>
              )}
              <dl className="max-w-prose space-y-3">
                <div><dt className="label">Problem</dt><dd>{c.problem}</dd></div>
                <div>
                  <dt className="label">What I chose to do</dt>
                  <dd><ul className="list-disc space-y-1 pl-5">{c.decision.map((x) => <li key={x}>{x}</li>)}</ul></dd>
                </div>
                <div><dt className="label">Why</dt><dd>{c.why}</dd></div>
                <div className="border-l-2 border-accent pl-4"><dt className="label">What changed</dt><dd className="font-semibold">{c.changed}</dd></div>
              </dl>
              {c.snippet && (
                <figure className="snippet">
                  <figcaption className="label">{c.snippet.caption}</figcaption>
                  <pre><code>{c.snippet.code}</code></pre>
                </figure>
              )}
              <p className="mt-3 text-sm text-muted">{c.tools}</p>
            </article>
          ))}
        </div>
        <h3 className="mt-14 mb-4 font-mono text-sm font-medium text-muted">More from production</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {more.map((m) => (
            <div key={m.title} data-reveal className="lift rounded-[4px] border border-line p-4">
              <h4 className="mb-1 font-semibold">{m.title}</h4>
              <p className="text-sm text-muted">{m.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <div className="space-y-9">
          {roles.map((r) => (
            <div key={r.title + r.when} data-reveal className="rail">
              <h3 className="font-semibold">{r.title}</h3>
              <p className="mb-2 text-sm text-muted">{r.company} · {r.when}</p>
              <ul className="max-w-prose list-disc space-y-1.5 pl-5">{r.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="about" title="How I work">
        <p className="max-w-prose text-lg" data-reveal>{whatIDo}</p>
        <div className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {principles.map((p) => (
            <div key={p.title} data-reveal className="border-t-2 border-accent pt-3">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-sm text-muted">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="needs" title="What staging and production need">
        <ul className="grid gap-4 sm:grid-cols-2">
          {needs.map((n) => (
            <li key={n.need} data-reveal className="lift rounded-[4px] border border-line p-4">
              <h3 className="mb-1 font-semibold">{n.need}</h3>
              <p className="mb-2 text-sm text-muted">{n.how}</p>
              <a className="link text-sm" href={n.proof}>See it<span className="sr-only">: {n.need}</span></a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="projects" title="Personal projects" wide>
        <p className="mb-4 max-w-prose text-muted">Separate from my job, with code you can read. Each diagram shows what happens when something fails.</p>
        <p className="mb-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <span className="font-mono text-muted">Try:</span>
          {failures.map((f) => (
            <a key={f.run} className="link" href={`#${f.run.split(":")[0]}`} data-run={f.run}>{f.label}</a>
          ))}
        </p>
        <div className="space-y-14">{systems.map((s) => <SystemPanel key={s.slug} system={s} />)}</div>
        {moreCode.map((m) => (
          <p key={m.repo} className="mt-10 max-w-prose" data-reveal>
            <ExternalLink href={m.repo}>{m.title}</ExternalLink>. {m.text}
          </p>
        ))}
      </Section>

      <Section id="writing" title="Writing">
        <ul className="space-y-6">
          {notes.map((n) => (
            <li key={n.slug} data-reveal>
              <a className="link font-semibold" href={`/notes/${n.slug}/`}>{n.title}</a>
              <p className="max-w-prose">{n.summary}</p>
              <p className="font-mono text-xs text-muted">{n.minutes} min read</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="skills" title="Skills and certifications">
        <dl className="space-y-2">
          {skills.map((s) => (
            <div key={s.area} className="md:flex md:gap-4">
              <dt className="shrink-0 font-semibold md:w-52">{s.area}</dt>
              <dd>{s.tools}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-8 space-y-1">
          {credentials.map((c) => (
            <li key={c.name}>{c.name}{c.verify && <> · <ExternalLink href={c.verify}>Verify</ExternalLink></>}</li>
          ))}
        </ul>
      </Section>

      <Section id="contact" title="Contact">
        <p className="mb-4 max-w-prose">For Cloud, DevOps, Platform or SRE roles, or to talk about something here, send me an email.</p>
        <p className="mb-4 flex items-center gap-2"><Mail size={18} aria-hidden="true" /><a className="link select-all" href={`mailto:${site.email}`}>{site.email}</a></p>
        <p className="flex gap-6"><ExternalLink href={site.github}>GitHub</ExternalLink><ExternalLink href={site.linkedin}>LinkedIn</ExternalLink></p>
      </Section>

      <button type="button" className="motion-toggle" data-motion-toggle hidden>Pause motion</button>
      <Script src="/sim.js" strategy="afterInteractive" />
      <Script src="/motion.js" strategy="afterInteractive" />
      <Script src="/film.js" strategy="afterInteractive" />
    </main>
  );
}
