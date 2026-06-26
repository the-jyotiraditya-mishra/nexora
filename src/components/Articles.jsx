const sideArticles = [
    "Why Your AI Outputs Feel Inconsistent",
    "From Prompting to Systems: The Real Shift in AI",
];

export default function Articles() {
    return (
        <section
            id="articles"
            className="section section-light articles-section"
            aria-labelledby="articles-title"
        >
            <div className="light-grid" aria-hidden="true" />

            <div className="container articles-wrap">
                <div className="articles-head reveal">
                    <h2 id="articles-title" className="section-title">
                        Field logic
                    </h2>

                    <p className="section-copy">
                        Deep dives into AI architecture, agent automation, and the future of
                        enterprise intelligence. Stay ahead of the neural curve.
                    </p>
                </div>

                <div className="articles-layout">
                    <article className="main-article card-light reveal">
                        <div className="article-visual" aria-hidden="true">
                            <span>AI</span>
                        </div>

                        <div>
                            <p className="article-meta">APR 29, 2026 · 2 MINS READ</p>
                            <h3>What It Takes to Turn AI Into a Business Asset</h3>
                            <a className="btn btn-dark" href="#contact">
                                View Articles
                            </a>
                        </div>
                    </article>

                    <div className="side-articles">
                        {sideArticles.map((title) => (
                            <article className="side-article card-light reveal" key={title}>
                                <p className="article-meta">SYSTEM NOTE</p>
                                <h3>{title}</h3>
                                <a href="#contact" aria-label={`Read article: ${title}`}>
                                    Read insight →
                                </a>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}