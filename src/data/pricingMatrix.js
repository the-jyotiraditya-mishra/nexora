export const pricingMatrix = {
  USD: { symbol: "$", multiplier: 1, tariff: 1 },
  INR: { symbol: "₹", multiplier: 83, tariff: 1 },
  EUR: { symbol: "€", multiplier: 0.92, tariff: 1.08 },
};

export const tiers = {
  starter: {
    key: "starter",
    name: "Starter",
    baseMonthly: 29,
    description: "For founders testing secure AI automation.",
    features: ["3 AI agents", "5 workflows", "Basic telemetry", "Email support"],
  },
  pro: {
    key: "pro",
    name: "Pro",
    baseMonthly: 79,
    description: "For teams shipping production workflow systems.",
    features: ["15 AI agents", "Unlimited workflows", "Advanced analytics", "Priority support"],
  },
  enterprise: {
    key: "enterprise",
    name: "Enterprise",
    baseMonthly: 199,
    description: "For enterprises scaling secure neural operations.",
    features: ["Unlimited agents", "Custom deployment", "SLA monitoring", "Dedicated architect"],
  },
};

export const billing = {
  monthly: 1,
  annual: 12 * 0.8,
};