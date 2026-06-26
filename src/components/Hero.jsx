const services = [
    "AI Strategy",
    "Custom Agents",
    "Process Automation",
    "Data Intelligence",
];

export default function Hero() {
    return (
        <section className="hero section-dark" aria-labelledby="hero-title">
            <div className="hero-bg-grid" aria-hidden="true" />
            <div className="hero-bg-noise" aria-hidden="true" />
            <div className="hero-glow hero-glow-one" aria-hidden="true" />
            <div className="hero-glow hero-glow-two" aria-hidden="true" />

            <div className="container hero-inner">
                <div className="hero-content">
                    <p className="section-label">Enterprise AI Automation Platform</p>

                    <h1 id="hero-title" className="hero-title">
                        Power your future with AI
                    </h1>

                    <p className="hero-copy">
                        Deploy custom enterprise agents and automate complex workflows.
                        Scale your intelligence with next-gen automation.
                    </p>

                    <div className="hero-actions">
                        <a className="btn btn-primary hero-cta" href="#workflow">
                            Build A Workflow
                            <span aria-hidden="true">→</span>
                        </a>
                    </div>
                </div>

                <aside className="hero-panel" aria-label="Nexora AI service areas">
                    <div className="hero-panel-top">
                        <span>AI OPS</span>
                        <span>LIVE</span>
                    </div>

                    <nav className="hero-service-list" aria-label="Hero services">
                        {services.map((service, index) => (
                            <a
                                href="#services"
                                key={service}
                                style={{ "--delay": `${index * 70}ms` }}
                            >
                                <span>{service}</span>
                                <span aria-hidden="true">↗</span>
                            </a>
                        ))}
                    </nav>

                    <div className="hero-mini-dashboard" aria-hidden="true">
                        <div className="hero-signal">
                            <span />
                            <span />
                            <span />
                            <span />
                        </div>

                        <div>
                            <strong>99.99%</strong>
                            <small>workflow uptime</small>
                        </div>
                    </div>
                </aside>
            </div>

            <div className="hero-bottom-line" aria-hidden="true">
                <span>NEURAL SYSTEMS</span>
                <span>AUTONOMOUS WORKFLOWS</span>
                <span>SECURE DATA OPS</span>
            </div>
        </section>
    );
}