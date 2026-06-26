import { useState } from "react";

const columns = [
    {
        title: "Quick Links",
        links: ["Home", "Pricing", "Projects", "Articles"],
    },
    {
        title: "Company",
        links: ["About Us", "Contact Us", "Book A Call", "More Templates"],
    },
    {
        title: "Policies",
        links: ["Terms & Conditions", "Privacy Policy"],
    },
];

const socials = ["X", "LinkedIn", "YouTube", "Instagram"];

export default function Footer() {
    const [message, setMessage] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        setMessage("Subscribed successfully.");
        event.currentTarget.reset();
    }

    return (
        <footer className="site-footer section-dark">
            <div className="grid-lines" aria-hidden="true" />
            <div className="noise" aria-hidden="true" />

            <div className="container footer-wrap">
                <div className="footer-brand reveal">
                    <a href="#main-content" className="footer-logo" aria-label="Nexora AI Systems home">
                        Nexora AI Systems
                    </a>

                    <p>
                        Enterprise AI automation infrastructure for secure agents, neural
                        workflows, and intelligent data operations.
                    </p>
                </div>

                <nav className="footer-nav reveal" aria-label="Footer navigation">
                    {columns.map((column) => (
                        <div className="footer-column" key={column.title}>
                            <h2>{column.title}</h2>

                            {column.links.map((link) => (
                                <a href="#main-content" key={link}>
                                    {link}
                                </a>
                            ))}
                        </div>
                    ))}
                </nav>

                <div className="footer-newsletter reveal">
                    <p className="section-label">Newsletter</p>
                    <h2>Subscribe for agentic AI updates</h2>
                    <form onSubmit={handleSubmit}>
                        <input type="email" placeholder="email@company.com" required />
                        <button type="submit">Subscribe</button>
                    </form>
                    {message && <small role="status">{message}</small>}
                </div>

                <div className="footer-social reveal" aria-label="Social links">
                    {socials.map((social) => (
                        <a href="#main-content" key={social}>
                            {social}
                        </a>
                    ))}
                </div>

                <div className="footer-bottom reveal">
                    <p>© 2026 Nexora AI Systems. Built for Frontend Battle 3.0.</p>
                    <span>Secure agents / Autonomous workflows</span>
                </div>

                <strong className="footer-wordmark" aria-hidden="true">
                    Nexora
                </strong>
            </div>
        </footer>
    );
}