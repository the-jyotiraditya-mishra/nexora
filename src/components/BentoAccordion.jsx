import { useEffect, useId, useState } from "react";

const modules = [
  {
    title: "Autonomous Agents",
    text: "Deploy agents that reason, call tools, and execute tasks across your stack.",
    metric: "01",
  },
  {
    title: "Workflow Automation",
    text: "Connect triggers, decisions, and outputs into reliable production workflows.",
    metric: "02",
  },
  {
    title: "Data Intelligence",
    text: "Transform scattered data into structured, searchable, actionable knowledge.",
    metric: "03",
  },
  {
    title: "Secure Deployment",
    text: "Ship with access control, encryption, and observability built in.",
    metric: "04",
  },
  {
    title: "Real-Time Analytics",
    text: "Monitor latency, usage, accuracy, and workflow health as they happen.",
    metric: "05",
  },
  {
    title: "API Integrations",
    text: "Connect your agents to CRMs, databases, messaging tools, and internal systems.",
    metric: "06",
  },
];

export default function BentoAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const baseId = useId();

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");

    const syncViewport = (event) => {
      setIsMobile(event.matches);
    };

    setIsMobile(mediaQuery.matches);

    mediaQuery.addEventListener("change", syncViewport);

    return () => {
      mediaQuery.removeEventListener("change", syncViewport);
    };
  }, []);

  function handleKeyDown(event, index) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setActiveIndex(index);
    }

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIndex((index + 1) % modules.length);
    }

    if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex((index - 1 + modules.length) % modules.length);
    }
  }

  return (
    <section
      id="modules"
      className="section section-dark bento-section"
      aria-labelledby="bento-title"
    >
      <div className="grid-lines" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      <div className="container bento-wrap">
        <div className="bento-heading reveal">
          <p className="section-label">Adaptive Modules</p>

          <h2 id="bento-title" className="section-title">
            Adaptive intelligence modules
          </h2>

          <p className="section-copy">
            A responsive system layer that turns enterprise AI capabilities into
            a desktop bento grid and a mobile accordion without losing active
            user context.
          </p>
        </div>

        {!isMobile ? (
          <div className="bento-grid" aria-label="Desktop AI feature bento grid">
            {modules.map((item, index) => (
              <article
                key={item.title}
                className={`bento-card card-dark reveal ${
                  activeIndex === index ? "is-active" : ""
                }`}
                tabIndex="0"
                aria-label={item.title}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                <span className="bento-number">{item.metric}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="bento-arrow" aria-hidden="true">
                  ↗
                </span>
              </article>
            ))}
          </div>
        ) : (
          <div className="module-accordion" aria-label="Mobile AI feature accordion">
            {modules.map((item, index) => {
              const panelId = `${baseId}-panel-${index}`;
              const buttonId = `${baseId}-button-${index}`;
              const isOpen = activeIndex === index;

              return (
                <article className="accordion-item reveal" key={item.title}>
                  <button
                    id={buttonId}
                    className="accordion-trigger"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                  >
                    <span>{item.metric}</span>
                    <strong>{item.title}</strong>
                    <em aria-hidden="true">{isOpen ? "−" : "+"}</em>
                  </button>

                  <div
                    id={panelId}
                    className={`accordion-panel ${isOpen ? "is-open" : ""}`}
                    role="region"
                    aria-labelledby={buttonId}
                  >
                    <p>{item.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}