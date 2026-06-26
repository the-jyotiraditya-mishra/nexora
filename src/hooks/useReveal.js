import { useEffect } from "react";

export default function useReveal() {
    useEffect(() => {
        const revealElements = document.querySelectorAll(".reveal");

        if (!revealElements.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                });
            },
            {
                root: null,
                threshold: 0.16,
                rootMargin: "0px 0px -40px 0px",
            }
        );

        revealElements.forEach((element, index) => {
            element.style.transitionDelay = `${Math.min(index * 35, 180)}ms`;
            observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);
}