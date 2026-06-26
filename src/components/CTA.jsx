import { useState } from "react";

export default function CTA() {
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("Subscribed. Neural updates will arrive soon.");
    event.currentTarget.reset();
  }

  return (
    <section
      id="contact"
      className="section section-dark cta-section"
      aria-labelledby="cta-title"
    >
      <div className="grid-lines" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      <div className="container cta-wrap reveal">
        <p className="section-label">Get Started</p>

        <h2 id="cta-title" className="section-title">
          Build your AI systems
        </h2>

        <p className="section-copy">
          Weekly insights on automation, AI workflows, and real builds. No
          fluff, just what works.
        </p>

        <form className="cta-form" onSubmit={handleSubmit}>
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>

          <input
            id="newsletter-email"
            name="email"
            type="email"
            placeholder="jane@company.com"
            autoComplete="email"
            required
          />

          <button className="btn btn-primary cta-submit" type="submit">
            Subscribe
            <span aria-hidden="true">→</span>
          </button>
        </form>

        {message && (
          <p className="cta-success" role="status">
            {message}
          </p>
        )}
      </div>
    </section>
  );
}