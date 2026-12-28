const stations = [
  { name: "Commit", sub: "Git" },
  { name: "Build", sub: "Actions" },
  { name: "Deploy", sub: "Swarm" },
  { name: "Watch", sub: "60s" },
];

// An animated picture of one release. public/film.js drives it; without script it shows a finished release.
export function ReleaseFilm() {
  return (
    <figure className="film" data-film data-step="done" data-kind="good">
      <div className="film-head">
        <span>Release path</span>
        <span className="film-beat" data-film-beat>v42 live</span>
      </div>
      <div className="film-rail" aria-hidden="true"><i /><em><b /></em></div>
      <ol className="film-stations">
        {stations.map((s) => (
          <li key={s.name}><b>{s.name}</b><span>{s.sub}</span></li>
        ))}
      </ol>
      <div className="film-cluster" aria-hidden="true">
        <div className="task task-old"><b>v41</b><span data-old-state>stopped</span></div>
        <div className="task task-new"><b>v42</b><span data-new-state>live</span></div>
        <div className="monitor"><span>monitor: 60s</span><i /></div>
      </div>
      <p className="film-caption" data-film-caption>v42 passed its health check and stayed healthy, so v41 is gone.</p>
      <div className="film-buttons" data-film-buttons hidden>
        <button type="button" data-film-run="good">Ship a good release</button>
        <button type="button" data-film-run="bad">Ship a broken release</button>
      </div>
      <figcaption>An illustration of the automatic rollback described in the first story below.</figcaption>
    </figure>
  );
}
