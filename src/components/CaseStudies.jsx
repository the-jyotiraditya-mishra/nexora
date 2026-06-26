const caseStudies = [
  {
    company: "Cigna Smart Health Systems",
    year: "//2026",
    text: "Revolutionizing patient care through predictive analytics and seamless AI-driven diagnostic integration tools.",
    tag: "HEALTH AI",
  },
  {
    company: "Aetna Health Data Ecosystem",
    year: "//2026",
    text: "We automated Aetna’s member data management using secure AI to provide personalized care and clinical insights.",
    tag: "DATA OPS",
  },
  {
    company: "Anthem Neural Care Network",
    year: "//2026",
    text: "We deployed a custom LLM to automate provider relations, reducing ticket latency by eighty-five percent.",
    tag: "LLM SYSTEM",
  },
];

export default function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="section section-light case-section"
      aria-labelledby="case-title"
    >
      <div className="light-grid" aria-hidden="true" />

      <div className="container case-wrap">
        <div className="case-intro reveal">
          <p className="section-label">Case Studies</p>

          <h2 id="case-title" className="section-title">
            Proven neural solutions
          </h2>

          <p className="section-copy">
            We partner with industry leaders to deploy bespoke AI agents that
            solve complex operational hurdles and drive measurable growth.
          </p>
        </div>

        <div className="case-list" aria-label="Armory AI case studies">
          {caseStudies.map((item, index) => (
            <article className="case-row reveal" key={item.company}>
              <div className="case-index">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="case-logo" aria-hidden="true">
                <span>{item.company.charAt(0)}</span>
              </div>

              <div className="case-main">
                <div className="case-meta">
                  <span>{item.tag}</span>
                  <span>{item.year}</span>
                </div>

                <h3>{item.company}</h3>
                <p>{item.text}</p>
              </div>

              <a
                className="case-arrow"
                href="#workflow"
                aria-label={`View ${item.company} case study`}
              >
                →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}