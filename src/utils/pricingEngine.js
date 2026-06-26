import { billing, pricingMatrix } from "../data/pricingMatrix";

export function calculateFinalPrice(tier, currency, billingCycle) {
    const price =
        tier.baseMonthly *
        pricingMatrix[currency].multiplier *
        pricingMatrix[currency].tariff *
        billing[billingCycle];

    return Math.round(price);
}

export function formatPrice(tier, currency, billingCycle) {
    const symbol = pricingMatrix[currency].symbol;
    const value = calculateFinalPrice(tier, currency, billingCycle);

    return `${symbol}${value.toLocaleString("en-IN")}`;
}