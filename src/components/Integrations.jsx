const integrations = [
  "Slack",
  "GitHub",
  "Notion",
  "Stripe",
  "Airtable",
  "HubSpot",
  "Postgres",
  "Google Drive",
];

export default function Integrations() {
  return (
    <section
      id="integrations"
      className="section section-dark integrations-section"
      aria-labelledby="integrations-title"
    >
      <div className="grid-lines" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      <div className="container integrations-wrap">
        <div className="integrations-head reveal">
          <p className="section-label">Integrations</p>

          <h2 id="integrations-title" className="section-title">
            Armory bridges the gap between your data and your tools.
          </h2>

          <p className="section-copy">
            Deploy agents that live where you work, from Slack to GitHub and
            beyond.
          </p>
        </div>

        <div className="integrations-grid" aria-label="Supported integrations">
          {integrations.map((item, index) => (
            <article className="integration-card reveal" key={item}>
              <div className="integration-icon" aria-hidden="true">
                {item.slice(0, 2).toUpperCase()}
              </div>

              <h3>{item}</h3>
              <span>Connected Node {String(index + 1).padStart(2, "0")}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}