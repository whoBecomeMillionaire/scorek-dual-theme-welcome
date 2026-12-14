export const PRO_PLAN = {
  name: "Pro Monthly",
  price: 37,
  currency: "SAR",
  interval: "month",
  features: ["Unlimited games", "No restrictions", "Cancel anytime"],
} as const;

export const PRO_PRICE = `${PRO_PLAN.price} ${PRO_PLAN.currency}/${PRO_PLAN.interval}`;
