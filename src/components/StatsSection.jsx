const metrics = [
  {
    value: "12ms",
    label: "Response Time",
    text: "Average latency across active agent workflows.",
  },
  {
    value: "10x",
    label: "Faster Automation",
    text: "Speed improvement compared to manual operations.",
  },
  {
    value: "99%",
    label: "Accuracy",
    text: "Measured consistency across production decisions.",
  },
];

export default function StatsSection() {
  return (
    <section
      id="stats"
      className="section section-dark stats-section"
      aria-labelledby="stats-title"
    >
      <div className="grid-lines" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      <div className="container stats-wrap">
        <div className="stats-copy reveal">
          <p className="section-label">Impact</p>

          <h2 id="stats-title" className="section-title">
            Faster systems. Cleaner workflows. Measurable intelligence.
          </h2>

          <p className="section-copy">
            Nexora AI compresses operational latency with autonomous agents,
            secure data orchestration, and production-grade automation pipelines.
          </p>

          <a className="btn btn-primary" href="#case-studies">
            Explore
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="stats-metrics" aria-label="Nexora AI performance metrics">
          {metrics.map((item, index) => (
            <article
              className="stat-card reveal"
              key={item.label}
              style={{ "--delay": `${index * 80}ms` }}
            >
              <strong className="metric">{item.value}</strong>

              <div>
                <span>{item.label}</span>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}