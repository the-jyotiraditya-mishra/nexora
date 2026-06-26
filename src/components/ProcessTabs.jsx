import { useState } from "react";

const tabs = [
  {
    label: "Discovery",
    score: "8/10",
    text: "Map operational bottlenecks, data paths, tool access, and automation opportunities before writing a single workflow.",
  },
  {
    label: "Analysis",
    score: "9/10",
    text: "Evaluate agent performance with surgical precision. Get real-time scoring on accuracy, safety, and contextual relevance.",
  },
  {
    label: "Training",
    score: "100%",
    text: "Refine prompts, retrieval paths, fallback behavior, and tool-calling logic using controlled feedback loops.",
  },
  {
    label: "Deploy",
    score: "8.5",
    text: "Move from sandbox to production with monitoring, access control, versioning, and enterprise observability.",
  },
];

export default function ProcessTabs() {
  const [activeIndex, setActiveIndex] = useState(1);
  const active = tabs[activeIndex];

  function handleKeyDown(event, index) {
    if (event.key === "ArrowRight") {
      setActiveIndex((index + 1) % tabs.length);
    }

    if (event.key === "ArrowLeft") {
      setActiveIndex((index - 1 + tabs.length) % tabs.length);
    }
  }

  return (
    <section
      id="process"
      className="section section-dark process-section"
      aria-labelledby="process-title"
    >
      <div className="grid-lines" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      <div className="container process-wrap">
        <div className="process-head reveal">
          <p className="section-label">AI System Process</p>

          <h2 id="process-title" className="section-title">
            Engineered for autonomy
          </h2>

          <p className="section-copy">
            Go beyond simple chat interfaces. The platform provides the underlying
            architecture to build, test, and scale enterprise-grade agents.
          </p>
        </div>

        <div className="process-layout">
          <div className="process-visual reveal" aria-hidden="true">
            <div className="mock-browser">
              <div className="browser-top">
                <span />
                <span />
                <span />
              </div>

              <div className="score-card">
                <p>AGENT SCORE</p>
                <strong>{active.score}</strong>
                <div className="stars">★★★★★</div>
              </div>

              <div className="progress-stack">
                <span style={{ "--width": "86%" }} />
                <span style={{ "--width": "74%" }} />
                <span style={{ "--width": "92%" }} />
              </div>

              <div className="metric-boxes">
                {["9/10", "8/10", "100%", "8.5"].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="process-content reveal">
            <div className="process-tabs" role="tablist" aria-label="AI process tabs">
              {tabs.map((tab, index) => (
                <button
                  key={tab.label}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === index}
                  className={activeIndex === index ? "is-active" : ""}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <article className="process-panel" key={active.label}>
              <h3>{active.label}</h3>
              <p>{active.text}</p>
              <small>Quantify every interaction for total quality.</small>

              <a className="btn btn-primary" href="#performance">
                SCORE METRICS
              </a>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}