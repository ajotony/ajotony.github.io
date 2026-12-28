import type { System } from "@/content/systems";
import { Diagram } from "./Diagram";
import { ExternalLink } from "./ExternalLink";

function Part({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h4 className="mb-1 font-mono text-xs font-medium text-accent">{title}</h4>
      <ul className="list-disc space-y-1 pl-5">{items.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}

export function SystemPanel({ system: s }: { system: System }) {
  return (
    <article id={s.slug} data-reveal className="system border-b border-line pb-12 last:border-0">
      <h3 className="mb-2 text-xl font-semibold tracking-tight">{s.title}</h3>
      <p className="mb-5 max-w-prose">{s.summary}</p>

      <div className="sim" data-sim={s.slug}>
        <div className="sim-buttons" role="group" aria-label={`Scenarios for ${s.title}`}>
          {s.scenarios.map((sc) => (
            <button key={sc.id} type="button" className="scenario" data-scenario={sc.id} data-kind={sc.kind} aria-pressed="false">
              {sc.label}
            </button>
          ))}
        </div>
        <div className="sim-body">
          <div className="sim-stage"><Diagram id={s.slug} spec={s.diagram} /></div>
          <div className="sim-side">
            <ol className="sim-log" aria-live="polite">
              <li className="sim-hint">Pick a button above and watch the diagram.</li>
            </ol>
            <div className="sim-controls">
              <button type="button" data-act="back">Back</button>
              <button type="button" data-act="next">Step</button>
              <button type="button" data-act="replay">Replay</button>
              <button type="button" data-act="pause" aria-pressed="false">Pause motion</button>
            </div>
          </div>
        </div>
        <script type="application/json" className="sim-data" dangerouslySetInnerHTML={{ __html: JSON.stringify(s.scenarios).replace(/</g, "\\u003c") }} />
      </div>

      <details className="case">
        <summary>Problem, decisions and trade-off</summary>
        <div className="mt-4 max-w-prose space-y-5">
          <Part title="Problem" items={[s.problem]} />
          <Part title="Decisions" items={s.decisions.map((d) => `${d.title}. ${d.why}`)} />
          <Part title="Checked while it ran" items={s.proof ?? []} />
          <Part title="What broke" items={s.broke} />
          <Part title="Trade-off" items={[s.tradeoff]} />
        </div>
      </details>
      <p className="mt-4 text-sm text-muted">{s.tech.join(" · ")}</p>
      {s.repo && <p className="mt-2 text-sm"><ExternalLink href={s.repo}>Code on GitHub</ExternalLink></p>}
    </article>
  );
}
