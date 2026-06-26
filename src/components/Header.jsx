import { useEffect, useState } from "react";
import XMark from "../assets/x-mark.svg";
import LinkIcon from "../assets/link.svg";

const quickLinks = [
    { label: "Home", href: "#main-content" },
    { label: "Pricing", href: "#pricing" },
    { label: "About", href: "#architecture" },
    { label: "Projects", href: "#case-studies" },
    { label: "Articles", href: "#articles" },
    { label: "Contact Us", href: "#contact" },
];

const otherLinks = [
    { label: "AI Strategy", href: "#services" },
    { label: "Custom Agents", href: "#workflow" },
    { label: "Data Intelligence", href: "#integrations" },
    { label: "Book A Call", href: "#contact" },
];

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    function closeMenu() {
        setIsOpen(false);
    }

    useEffect(() => {
        function onKeyDown(event) {
            if (event.key === "Escape") closeMenu();
        }

        window.addEventListener("keydown", onKeyDown);
        document.body.style.overflow = isOpen ? "hidden" : "";

        return () => {
            window.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    return (
        <>
            <header className="arm-header">
                <a
                    href="#main-content"
                    className="arm-logo"
                    aria-label="Nexora AI home"
                >
                    Nexora AI
                </a>

                <button
                    className="arm-menu-btn"
                    type="button"
                    aria-label="Open navigation menu"
                    aria-expanded={isOpen}
                    aria-controls="site-navigation-menu"
                    onClick={() => setIsOpen(true)}
                >
                    <span />
                    <span />
                </button>
            </header>

            <div
                id="site-navigation-menu"
                className={`arm-menu ${isOpen ? "is-open" : ""}`}
                aria-hidden={!isOpen}
            >
                <section className="arm-menu-left" aria-label="Nexora AI introduction">
                    <a
                        href="#main-content"
                        className="arm-logo"
                        aria-label="Nexora AI home"
                        onClick={closeMenu}
                    >
                        Nexora AI
                    </a>

                    <div className="arm-menu-copy">
                        <small>Nexora Systems 2026</small>
                        <h2>
                            Connect agents, data, and workflows into one autonomous operating
                            layer.
                        </h2>
                    </div>

                    <p className="arm-address">AGENTIC AI AUTOMATION COMPANY</p>
                </section>

                <section className="arm-menu-right" aria-label="Navigation menu">
                    <button
                        className="arm-close"
                        type="button"
                        aria-label="Close navigation menu"
                        onClick={closeMenu}
                    >
                        <img src={XMark} alt="" aria-hidden="true" />
                    </button>

                    <nav className="arm-menu-cols" aria-label="Primary navigation">
                        <div>
                            <p>Quick Links</p>
                            {quickLinks.map((item) => (
                                <a href={item.href} key={item.label} onClick={closeMenu}>
                                    {item.label}
                                    <img src={LinkIcon} alt="" aria-hidden="true" />
                                </a>
                            ))}
                        </div>

                        <div>
                            <p>Other Links</p>
                            {otherLinks.map((item) => (
                                <a href={item.href} key={item.label} onClick={closeMenu}>
                                    {item.label}
                                    <img src={LinkIcon} alt="" aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                    </nav>

                    <div className="arm-menu-image" aria-hidden="true" />
                </section>
            </div>
        </>
    );
}