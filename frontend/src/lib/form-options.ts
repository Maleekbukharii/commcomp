import type { BudgetType, BusinessModel } from "./types";

export const COUNTRIES = [
  "Australia",
  "Bangladesh",
  "Brazil",
  "Canada",
  "Egypt",
  "France",
  "Germany",
  "India",
  "Indonesia",
  "Italy",
  "Japan",
  "Malaysia",
  "Mexico",
  "Netherlands",
  "New Zealand",
  "Nigeria",
  "Pakistan",
  "Poland",
  "Saudi Arabia",
  "Singapore",
  "South Africa",
  "Spain",
  "Sweden",
  "Turkey",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
];

export const CURRENCIES = [
  { code: "USD", name: "US dollar" },
  { code: "EUR", name: "Euro" },
  { code: "GBP", name: "British pound" },
  { code: "AED", name: "UAE dirham" },
  { code: "AUD", name: "Australian dollar" },
  { code: "BDT", name: "Bangladeshi taka" },
  { code: "BRL", name: "Brazilian real" },
  { code: "CAD", name: "Canadian dollar" },
  { code: "EGP", name: "Egyptian pound" },
  { code: "IDR", name: "Indonesian rupiah" },
  { code: "INR", name: "Indian rupee" },
  { code: "JPY", name: "Japanese yen" },
  { code: "MXN", name: "Mexican peso" },
  { code: "MYR", name: "Malaysian ringgit" },
  { code: "NGN", name: "Nigerian naira" },
  { code: "NZD", name: "New Zealand dollar" },
  { code: "PKR", name: "Pakistani rupee" },
  { code: "PLN", name: "Polish zloty" },
  { code: "SAR", name: "Saudi riyal" },
  { code: "SEK", name: "Swedish krona" },
  { code: "SGD", name: "Singapore dollar" },
  { code: "TRY", name: "Turkish lira" },
  { code: "ZAR", name: "South African rand" },
];

export const BUSINESS_MODELS: {
  value: BusinessModel;
  label: string;
  hint: string;
}[] = [
  { value: "D2C", label: "D2C", hint: "Your own brand, sold from your own store" },
  { value: "B2C", label: "B2C", hint: "Sold to shoppers through marketplaces or retail" },
  { value: "B2B", label: "B2B", hint: "Sold to other businesses, often in bulk" },
];

export const BUDGET_TYPES: {
  value: BudgetType;
  label: string;
  hint: string;
}[] = [
  { value: "strict", label: "Strict maximum", hint: "The plan can't cost more than this" },
  { value: "flexible", label: "Flexible", hint: "You could spend more for a stronger case" },
];

export const MAX_COMPETITORS = 5;
