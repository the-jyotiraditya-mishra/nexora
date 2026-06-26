const features = [
  {
    title: "Prime Logic",
    text: "We prioritize high-fidelity model alignment to ensure your agents deliver consistent results.",
  },
  {
    title: "Total Clarity",
    text: "Gain full observability into how your data is processed, indexed, and retrieved by your AI.",
  },
  {
    title: "Fast Cycles",
    text: "Transition from prototype to production in weeks, not months.",
  },
];

export default function LongTermSection() {
  return (
    <section
      id="architecture"
      className="section section-light longterm-section"
      aria-labelledby="longterm-title"
    >
      <div className="light-grid" aria-hidden="true" />

      <div className="container longterm-wrap">
        <div className="architecture-visual reveal" aria-hidden="true">
          <div className="architecture-orb" />
          <div className="architecture-grid">
            <span />
            <span />
            <span />
            <span />
          </div>

          <div className="architecture-card">
            <strong>AI CORE</strong>
            <p>Secure inference layer</p>
          </div>
        </div>

        <div className="architecture-copy reveal">
          <p className="section-label">Architecture</p>

          <h2 id="longterm-title" className="section-title">
            Built for the long term
          </h2>

          <p className="section-copy">
            We don’t just ship code; we architect neural ecosystems. Our
            approach combines rigorous testing with rapid deployment cycles.
          </p>

          <div className="architecture-features">
            {features.map((feature, index) => (
              <article className="architecture-feature card-light reveal" key={feature.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}