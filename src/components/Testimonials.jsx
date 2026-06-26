const testimonials = [
    {
        title: "Infrastructure that finally scales",
        company: "Vertex Labs",
        text: "The reliability is unmatched. We migrated our neural pipeline with zero downtime.",
    },
    {
        title: "Saved us months of R&D",
        company: "FlowState AI",
        text: "Instead of building our own agent logic from scratch, we used this platform and launched in weeks.",
    },
    {
        title: "Precision in every inference",
        company: "Neural Sync",
        text: "The observability tools let us monitor accuracy in real-time.",
    },
    {
        title: "Enterprise-grade by default",
        company: "Sentinel Ops",
        text: "The node-based builder is a game changer for our team.",
    },
];

export default function Testimonials() {
    return (
        <section
            id="testimonials"
            className="section section-light testimonials-section"
            aria-labelledby="testimonials-title"
        >
            <div className="light-grid" aria-hidden="true" />

            <div className="container testimonials-wrap">
                <div className="testimonials-head reveal">
                    <p className="section-label">Testimonials</p>

                    <h2 id="testimonials-title" className="section-title">
                        Trusted by the pioneers
                    </h2>

                    <p className="section-copy">
                        From high-growth startups to enterprise research labs, Armory is the
                        chosen infrastructure for teams building the next era of AI.
                    </p>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((item) => (
                        <article className="testimonial-card card-light reveal" key={item.company}>
                            <div className="quote-mark" aria-hidden="true">
                                “
                            </div>

                            <h3>{item.title}</h3>
                            <p>{item.text}</p>

                            <footer>
                                <strong>{item.company}</strong>
                                <span>Verified deployment</span>
                            </footer>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}