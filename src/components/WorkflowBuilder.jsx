import { useRef } from "react";

const nodes = [
    { name: "Email Trigger", type: "TRIGGER", x: 8, y: 28 },
    { name: "Edit Fields", type: "DATA", x: 28, y: 28 },
    { name: "AI Agent", type: "AGENT", x: 50, y: 28 },
    { name: "Code", type: "LOGIC", x: 72, y: 28 },
    { name: "If", type: "BRANCH", x: 50, y: 58 },
    { name: "Telegram", type: "OUTPUT", x: 72, y: 52 },
    { name: "Send Email", type: "OUTPUT", x: 72, y: 70 },
];

const workflowCards = [
    "Infinite Visual Canvas",
    "Autonomous Execution",
    "End-to-End Encryption",
    "Production-Ready Stack",
];

export default function WorkflowBuilder() {
    const boardRef = useRef(null);

    function handleMove(event) {
        const board = boardRef.current;
        if (!board) return;

        const rect = board.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 18;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 18;

        board.style.setProperty("--mx", `${x}px`);
        board.style.setProperty("--my", `${y}px`);
    }

    function resetMove() {
        const board = boardRef.current;
        if (!board) return;
        board.style.setProperty("--mx", `0px`);
        board.style.setProperty("--my", `0px`);
    }

    return (
        <section
            id="workflow"
            className="section section-dark workflow-section"
            aria-labelledby="workflow-title"
        >
            <div className="grid-lines" aria-hidden="true" />
            <div className="noise" aria-hidden="true" />

            <div className="container workflow-wrap">
                <div className="workflow-heading reveal">
                    <p className="section-label">Workflow Builder</p>

                    <h2 id="workflow-title" className="section-title">
                        Build logic at scale
                    </h2>

                    <p className="section-copy">
                        Design, deploy, and manage sophisticated AI workflows through an
                        intuitive visual interface. No complex coding — just pure logic.
                    </p>
                </div>

                <div
                    className="workflow-canvas reveal"
                    aria-label="AI workflow builder preview"
                    ref={boardRef}
                    onMouseMove={handleMove}
                    onMouseLeave={resetMove}
                >
                    <aside className="workflow-sidebar" aria-hidden="true">
                        <div className="sidebar-dot" />
                        <button>AI AGENT</button>
                        <button>AI CHAT</button>
                        <span />
                        <span />
                        <span />
                    </aside>

                    <div className="workflow-board">
                        <svg className="workflow-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <path d="M14 35 C23 35 22 35 28 35" />
                            <path d="M36 35 C43 35 43 35 50 35" />
                            <path d="M58 35 C65 35 65 35 72 35" />
                            <path d="M53 42 C53 49 53 52 53 58" />
                            <path d="M58 61 C65 57 65 57 72 56" />
                            <path d="M58 65 C65 70 65 70 72 74" />
                        </svg>

                        {nodes.map((node, index) => (
                            <article
                                className={`workflow-node node-${node.type.toLowerCase()}`}
                                key={node.name}
                                style={{
                                    left: `${node.x}%`,
                                    top: `${node.y}%`,
                                    "--delay": `${index * 55}ms`,
                                }}
                            >
                                <span>{node.type}</span>
                                <strong>{node.name}</strong>
                            </article>
                        ))}

                        <div className="workflow-branch" aria-hidden="true" />
                    </div>
                </div>

                <div className="workflow-card-grid">
                    {workflowCards.map((card) => (
                        <article className="workflow-info-card card-dark reveal" key={card}>
                            <span aria-hidden="true">✦</span>
                            <h3>{card}</h3>
                            <p>
                                Built for secure, observable, high-throughput AI automation in
                                real production environments.
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}