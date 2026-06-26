import { memo, useEffect, useMemo, useRef } from "react";
import { tiers } from "../data/pricingMatrix";
import { formatPrice } from "../utils/pricingEngine";

const tierList = Object.values(tiers);

const PricingCard = memo(function PricingCard({ tier, index, registerPrice, registerSuffix }) {
    return (
        <article
            className={`pricing-card card-light reveal ${index === 1 ? "is-featured" : ""}`}
            data-tier={tier.key}
        >
            <div className="pricing-card-top">
                <h3>{tier.name}</h3>
                {index === 1 && <span>Popular</span>}
            </div>

            <p>{tier.description}</p>

            <div className="pricing-price" aria-live="polite" aria-atomic="true">
                <span
                    ref={(node) => registerPrice(index, node)}
                    className="price-text"
                    data-price-node
                >
                    {formatPrice(tier, "USD", "monthly")}
                </span>

                <small ref={(node) => registerSuffix(index, node)}>/month</small>
            </div>

            <a className={index === 1 ? "btn btn-primary" : "btn btn-dark"} href="#contact">
                Start Building
            </a>

            <ul aria-label={`${tier.name} features`}>
                {tier.features.map((feature) => (
                    <li key={feature}>
                        <span aria-hidden="true">✓</span>
                        {feature}
                    </li>
                ))}
            </ul>
        </article>
    );
});

function Pricing() {
    const currencyRef = useRef(null);
    const billingRef = useRef(null);
    const priceRefs = useRef([]);
    const suffixRefs = useRef([]);
    const activeBillingRef = useRef("monthly");
    const activeCurrencyRef = useRef("USD");

    const annualSavingsText = useMemo(() => {
        return "Annual billing applies an exact 20% discount through the billing matrix.";
    }, []);

    function registerPrice(index, node) {
        if (node) priceRefs.current[index] = node;
    }

    function registerSuffix(index, node) {
        if (node) suffixRefs.current[index] = node;
    }

    function paintPrices() {
        const currency = activeCurrencyRef.current;
        const billingCycle = activeBillingRef.current;

        tierList.forEach((tier, index) => {
            const priceNode = priceRefs.current[index];
            const suffixNode = suffixRefs.current[index];

            if (priceNode) {
                priceNode.textContent = formatPrice(tier, currency, billingCycle);
            }

            if (suffixNode) {
                suffixNode.textContent = billingCycle === "annual" ? "/year" : "/month";
            }
        });
    }

    function handleBillingClick(event) {
        const button = event.target.closest("button[data-billing]");
        if (!button || !billingRef.current) return;

        const nextBilling = button.dataset.billing;

        if (activeBillingRef.current === nextBilling) return;

        activeBillingRef.current = nextBilling;

        billingRef.current.querySelectorAll("button[data-billing]").forEach((item) => {
            item.setAttribute("aria-pressed", String(item === button));
        });

        paintPrices();
    }

    function handleCurrencyChange(event) {
        activeCurrencyRef.current = event.target.value;
        paintPrices();
    }

    useEffect(() => {
        paintPrices();
    }, []);

    return (
        <section
            id="pricing"
            className="section section-light pricing-section"
            aria-labelledby="pricing-title"
        >
            <div className="light-grid" aria-hidden="true" />

            <div className="container pricing-wrap">
                <div className="pricing-head reveal">
                    <p className="section-label">Pricing Matrix</p>

                    <h2 id="pricing-title" className="section-title">
                        Scale intelligence your way
                    </h2>

                    <p className="section-copy">
                        Flexible pricing for teams building secure AI agents, automation
                        workflows, and data intelligence systems.
                    </p>
                </div>

                <div className="pricing-controls reveal" aria-label="Pricing controls">
                    <div
                        ref={billingRef}
                        className="billing-toggle"
                        onClick={handleBillingClick}
                        aria-label="Billing cycle"
                    >
                        <button type="button" data-billing="monthly" aria-pressed="true">
                            Monthly
                        </button>

                        <button type="button" data-billing="annual" aria-pressed="false">
                            Annual -20%
                        </button>
                    </div>

                    <label className="currency-select">
                        <span>Currency</span>

                        <select
                            ref={currencyRef}
                            defaultValue="USD"
                            onChange={handleCurrencyChange}
                            aria-label="Select pricing currency"
                        >
                            <option value="USD">USD $</option>
                            <option value="INR">INR ₹</option>
                            <option value="EUR">EUR €</option>
                        </select>
                    </label>
                </div>

                <p className="pricing-note reveal">{annualSavingsText}</p>

                <div className="pricing-grid">
                    {tierList.map((tier, index) => (
                        <PricingCard
                            key={tier.key}
                            tier={tier}
                            index={index}
                            registerPrice={registerPrice}
                            registerSuffix={registerSuffix}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default memo(Pricing);