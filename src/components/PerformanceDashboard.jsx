import { useEffect } from "react";

export default function PerformanceDashboard() {
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;

                const counters = document.querySelectorAll("[data-count]");

                counters.forEach((counter) => {
                    const target = Number(counter.dataset.count);
                    const suffix = counter.dataset.suffix || "";
                    let current = 0;

                    const increment = target / 40;

                    const timer = setInterval(() => {
                        current += increment;

                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }

                        counter.textContent =
                            target > 100
                                ? `${Math.floor(current)}${suffix}`
                                : `${current.toFixed(1).replace(".0", "")}${suffix}`;
                    }, 20);
                });

                observer.disconnect();
            },
            {
                threshold: 0.4,
            }
        );

        const section = document.querySelector("#performance");
        if (section) observer.observe(section);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="performance"
            className="section section-dark performance-section"
            aria-labelledby="performance-title"
        >
            <div className="grid-lines" aria-hidden="true" />
            <div className="noise" aria-hidden="true" />

            <div className="container">
                <div className="performance-heading reveal">
                    <p className="section-label">PRODUCT STATISTICS</p>

                    <h2 id="performance-title" className="section-title">
                        Optimized for performance
                    </h2>

                    <p className="section-copy">
                        Monitor every neural pulse in real-time. The platform provides deep
                        telemetry into agent accuracy, server latency, and token efficiency.
                    </p>
                </div>

                <div className="performance-grid">
                    {/* CARD 1 */}
                    <article className="dashboard-card reveal">
                        <small>SYSTEM LOAD</small>

                        <h3 data-count="98.7" data-suffix="%">
                            0%
                        </h3>

                        <div className="circular-gauge">
                            <div className="gauge-ring">
                                <div className="gauge-inner">
                                    <span data-count="12">0</span>
                                </div>
                            </div>
                        </div>

                        <div className="dashboard-footer">
                            <div>
                                <strong>79%</strong>
                                <span>Cache</span>
                            </div>

                            <div>
                                <strong>4M</strong>
                                <span>Uptime</span>
                            </div>
                        </div>
                    </article>

                    {/* CARD 2 */}
                    <article className="dashboard-card featured reveal">
                        <small>SLA RESPONSE</small>

                        <h3 data-count="99.99" data-suffix="%">
                            0%
                        </h3>

                        <div className="bar-chart">
                            <span className="sla-bar" />
                            <span className="sla-bar" />
                            <span className="sla-bar" />
                            <span className="sla-bar" />
                            <span className="sla-bar" />
                            <span className="sla-bar" />
                            <span className="sla-bar" />
                        </div>

                        <div className="dashboard-progress">
                            <span>SLA</span>
                            <strong>70%</strong>
                        </div>
                    </article>

                    {/* CARD 3 */}
                    <article className="dashboard-card reveal">
                        <small>TOKEN USAGE</small>

                        <h3 data-count="8.4" data-suffix="M">
                            0M
                        </h3>

                        <div className="speedometer-ring">
                            <div className="speedometer-inner">
                                <span data-count="264">0</span>
                            </div>
                        </div>

                        <div className="dashboard-footer">
                            <div>
                                <strong>104</strong>
                                <span>Total Queries</span>
                            </div>

                            <div>
                                <strong>79</strong>
                                <span>Active</span>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
}