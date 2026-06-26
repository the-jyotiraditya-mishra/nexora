const services = [
    {
        title: "Secure Guard",
        text: "Enterprise-grade protection for agent actions, sensitive workflows, access rules, and private data.",
        icon: "◇",
    },
    {
        title: "Agent Build",
        text: "Design custom AI agents with tool calling, memory, routing, and production-ready execution logic.",
        icon: "✦",
    },
    {
        title: "Cloud Scale",
        text: "Deploy automation systems built for high throughput, low latency, and always-on availability.",
        icon: "⬡",
    },
    {
        title: "Data Mining",
        text: "Turn scattered information into structured, searchable intelligence for every workflow.",
        icon: "⌁",
    },
];

export default function Services() {
    return (
        <section
            id="services"
            className="section section-dark services-section"
            aria-labelledby="services-title"
        >
            <div className="grid-lines" aria-hidden="true" />
            <div className="noise" aria-hidden="true" />

            <div className="container services-wrap">
                <div className="services-head reveal">
                    <p className="section-label">Technical Features</p>

                    <h2 id="services-title" className="section-title">
                        Agentic infrastructure for serious automation teams
                    </h2>

                    <p className="section-copy">
                        Build secure agents, automate operational workflows, and turn your
                        data into a reliable execution layer.
                    </p>
                </div>

                <div className="services-grid">
                    {services.map((item, index) => (
                        <article
                            className="service-card card-dark reveal"
                            key={item.title}
                            style={{ "--card-delay": `${index * 70}ms` }}
                        >
                            <span className="service-icon" aria-hidden="true">
                                {item.icon}
                            </span>

                            <div>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </div>

                            <span className="service-index" aria-hidden="true">
                                0{index + 1}
                            </span>
                        </article>
                    ))}
                </div>

                <div className="services-report reveal">
                    <p className="section-label">Statistics</p>

                    <h2 className="section-title">
                        Quantifiable impact across every deployment.
                    </h2>

                    <p className="section-copy">
                        We measure success by latency, accuracy, workflow completion rate,
                        and the speed of your neural operations.
                    </p>

                    <a className="btn btn-primary" href="#stats">
                        View Report
                        <span aria-hidden="true">→</span>
                    </a>
                </div>
            </div>
        </section>
    );
}