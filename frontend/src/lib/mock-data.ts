/**
 * MOCK DATA. Everything here is invented so the interface can be designed.
 * Nothing was researched, and the competitors are not real companies.
 */
import { unitProfit } from "./format";
import type { Brief, Report, UnitEconomics } from "./types";

const kettleUnit: UnitEconomics = {
  price: 54,
  productCost: 16.5,
  shippingAndFees: 9.8,
  marketing: 14.2,
};

const monthlyFixedCosts = 1800;
const setupCosts = [
  { item: "First stock order, 800 units", amount: 800 * kettleUnit.productCost },
  { item: "Launch advertising", amount: 4000 },
  { item: "Store and brand setup", amount: 3400 },
  { item: "Electrical safety testing", amount: 2900 },
  { item: "Contingency", amount: 1500 },
];
const monthlyUnits = [60, 95, 130, 170, 210, 250, 280, 300, 310, 330, 350, 360];

// Store setup and testing are spent before the first sale, so profit starts
// below zero. Stock and advertising are already counted in per-unit costs.
const spentBeforeLaunch = 3400 + 2900;
const cumulativeProfit = monthlyUnits.map((_, i) => ({
  month: `M${i + 1}`,
  value:
    monthlyUnits
      .slice(0, i + 1)
      .reduce((sum, n) => sum + n * unitProfit(kettleUnit) - monthlyFixedCosts, 0) -
    spentBeforeLaunch,
}));

export const sampleBrief: Brief = {
  productName: "Collapsible travel kettle",
  description: "A folding silicone kettle with dual voltage and a replaceable seal.",
  targetCountry: "United States",
  targetAudience: "Frequent travelers aged 25 to 45",
  sellingPrice: kettleUnit.price,
  productCost: kettleUnit.productCost,
  initialBudget: 25000,
  currency: "USD",
  businessModel: "D2C",
  budgetFlexibility: "strict",
  websiteUrl: null,
  competitorUrls: [],
};

export const sampleReport: Report = {
  market: {
    rating: "Strong",
    summary:
      "Demand peaks twice a year, before summer and again in December. A spring launch would leave time to collect reviews before the first peak.",
    searchInterest: [
      ["Jan", 52], ["Feb", 55], ["Mar", 63], ["Apr", 74], ["May", 88], ["Jun", 96],
      ["Jul", 91], ["Aug", 72], ["Sep", 58], ["Oct", 60], ["Nov", 83], ["Dec", 100],
    ].map(([month, value]) => ({ month: month as string, value: value as number })),
    findings: [
      { term: "Who buys", detail: "Travelers who dislike hotel kettles, and parents who need hot water on the move." },
      { term: "Why now", detail: "More trips are carry-on only, so a kettle that folds flat has a clear use." },
      { term: "What limits it", detail: "Most people buy one and keep it for years. Repeat sales need a second product." },
    ],
  },

  competitors: {
    rating: "Moderate",
    summary:
      "Four sellers cover the range from $29 to $89. Between $45 and $62 nobody offers dual voltage with a replaceable seal, which is the opening for this product.",
    rows: [
      { name: "Competitor A", price: 29, rating: 3.9, strength: "Lowest price", gap: "Seal wears out within a year" },
      { name: "Competitor B", price: 45, rating: 4.2, strength: "Wide marketplace reach", gap: "Single voltage only" },
      { name: "Competitor C", price: 62, rating: 4.4, strength: "Fast boil time", gap: "Too bulky for carry-on bags" },
      { name: "Competitor D", price: 89, rating: 4.6, strength: "Premium design", gap: "Priced out of reach for most buyers" },
    ],
  },

  product: {
    rating: "Strong",
    summary:
      "The folding design and dual voltage answer the two most common complaints in this category. Boil time is the weak spot, so state it plainly on the product page.",
    strengths: [
      "Folds to 5 cm, flatter than any of the four competitors",
      "Works on both 110 V and 240 V",
      "Seal can be replaced for $6 rather than buying a new kettle",
    ],
    weaknesses: [
      "Takes 6 minutes to boil, against 4 for Competitor C",
      "Holds 600 ml, enough for two cups",
      "Silicone smell on first use needs clear instructions",
    ],
  },

  financials: {
    rating: "Moderate",
    unit: kettleUnit,
    monthlyFixedCosts,
    setupCosts,
    cumulativeProfit,
    breakEvenUnits: Math.ceil(monthlyFixedCosts / unitProfit(kettleUnit)),
    paybackMonth: cumulativeProfit.findIndex((m) => m.value >= 0) + 1,
  },

  marketing: {
    rating: "Moderate",
    summary:
      "Spend the $4,000 launch budget where people are already planning trips. Hold back paid search until the store has reviews.",
    channels: [
      { name: "Short travel videos with creators", amount: 1600 },
      { name: "Paid social", amount: 1200 },
      { name: "Paid search", amount: 800 },
      { name: "Email and packing guides", amount: 400 },
    ],
    phases: [
      { when: "Days 1 to 30", title: "Prove the message", detail: "Send 40 units to travel creators and collect the first reviews." },
      { when: "Days 31 to 60", title: "Find the best channel", detail: "Test three adverts on paid social. Stop any that cost over $20 a sale." },
      { when: "Days 61 to 90", title: "Put money behind it", detail: "Move spend to the winner and start paid search on product terms." },
    ],
  },

  risks: {
    rating: "Watch",
    summary:
      "These risks could change the outcome. Safety testing comes first, because nothing can be sold until it passes.",
    rows: [
      { risk: "Safety testing fails or runs late", likelihood: "Medium", impact: "High", response: "Test a pre-production sample before ordering stock." },
      { risk: "Advertising costs more than $14.20 a sale", likelihood: "High", impact: "Medium", response: "Set a $20 ceiling and pause adverts that pass it." },
      { risk: "Competitor B adds dual voltage", likelihood: "Medium", impact: "Medium", response: "Lead with the replaceable seal, which is harder to copy." },
      { risk: "Heating fault leads to returns", likelihood: "Low", impact: "High", response: "Inspect each batch and hold product liability cover." },
    ],
  },

  recommendation: {
    verdict: "Go with conditions",
    summary:
      "The product earns enough per sale to work, and the plan uses the full $25,000 with $1,500 held for surprises. Go ahead if the three conditions below are met before the stock order.",
    conditions: [
      "A pre-production sample passes electrical safety testing",
      "The supplier confirms $16.50 a unit at 800 units, in writing",
      "A small advert test brings in sales for $20 or less each",
    ],
  },
};
