import { useState } from "react";

const faqs = [
  {
    question: "What is the platform?",
    answer:
      "It is a specialized infrastructure for building and deploying custom AI agents. We provide the neural logic and edge nodes required to run autonomous workflows at enterprise scale.",
  },
  {
    question: "Who is this platform designed for?",
    answer:
      "It is designed for startups, agencies, product teams, and enterprises building AI-powered automation systems.",
  },
  {
    question: "Does the platform provide pre-built agents?",
    answer:
      "Yes. It includes reusable agent patterns for data processing, workflow automation, support, analytics, and operations.",
  },
  {
    question: "How does it differ from a standard chatbot?",
    answer:
      "A chatbot only responds. This platform builds autonomous systems that connect tools, reason through workflows, and execute actions.",
  },
  {
    question: "Can I use my own custom domain?",
    answer: "Yes. Production deployments can be connected to custom domains.",
  },
  {
    question: "Is there a limit to how many agents can I build?",
    answer:
      "Limits depend on the selected plan, but the architecture is designed to scale.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  function handleKeyDown(event, index) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpenIndex(index);
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpenIndex((index + 1) % faqs.length);
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpenIndex((index - 1 + faqs.length) % faqs.length);
    }
  }

  return (
    <section
      id="faq"
      className="section section-light faq-section"
      aria-labelledby="faq-title"
    >
      <div className="light-grid" aria-hidden="true" />

      <div className="container faq-wrap">
        <div className="faq-left reveal">
          <h2 id="faq-title" className="section-title">
            Common inquiries
          </h2>

          <p className="section-copy">
            Everything you need to know about deploying, scaling, and securing
            your neural agents. Can’t find an answer?
          </p>

          <a className="btn btn-dark" href="#contact">
            Contact Us
          </a>
        </div>

        <div className="faq-list" aria-label="Frequently asked questions">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <article className="faq-item reveal" key={faq.question}>
                <button
                  id={buttonId}
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(index)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                >
                  <span>{faq.question}</span>
                  <strong aria-hidden="true">{isOpen ? "−" : "+"}</strong>
                </button>

                <div
                  id={panelId}
                  className={`faq-answer ${isOpen ? "is-open" : ""}`}
                  role="region"
                  aria-labelledby={buttonId}
                >
                  <p>{faq.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}