export type BusinessModel = "D2C" | "B2C" | "B2B";
export type BudgetType = "strict" | "flexible";

/** What the New analysis form holds. Numbers stay as text while editing. */
export interface BriefForm {
  productName: string;
  productDescription: string;
  targetCountry: string;
  targetAudience: string;
  currency: string;
  sellingPrice: string;
  unitCost: string;
  budget: string;
  budgetType: BudgetType;
  businessModel: BusinessModel;
  websiteUrl: string;
  competitorUrls: string[];
}

// Everything below mirrors backend/app/models.py. Change both together.

export interface Brief {
  productName: string;
  description: string;
  targetCountry: string;
  targetAudience: string;
  sellingPrice: number;
  productCost: number;
  initialBudget: number;
  currency: string;
  businessModel: BusinessModel;
  budgetFlexibility: BudgetType;
  websiteUrl: string | null;
  competitorUrls: string[];
}

/** How one unit's selling price is used up. Values are per unit. */
export interface UnitEconomics {
  price: number;
  productCost: number;
  shippingAndFees: number;
  marketing: number;
}

export type Verdict = "Go" | "Go with conditions" | "No-go" | "Not assessed";
export type Rating = "Strong" | "Moderate" | "Watch" | "Not assessed";
export type Level = "Low" | "Medium" | "High";

export interface MonthValue {
  month: string;
  value: number;
}

export interface Report {
  market: {
    rating: Rating;
    summary: string;
    searchInterest: MonthValue[];
    findings: { term: string; detail: string }[];
  };
  competitors: {
    rating: Rating;
    summary: string;
    rows: {
      name: string;
      price: number;
      rating: number;
      strength: string;
      gap: string;
    }[];
  };
  product: {
    rating: Rating;
    summary: string;
    strengths: string[];
    weaknesses: string[];
  };
  financials: {
    rating: Rating;
    unit: UnitEconomics;
    monthlyFixedCosts: number;
    setupCosts: { item: string; amount: number }[];
    cumulativeProfit: MonthValue[];
    breakEvenUnits: number | null;
    paybackMonth: number | null;
  };
  marketing: {
    rating: Rating;
    summary: string;
    channels: { name: string; amount: number }[];
    phases: { when: string; title: string; detail: string }[];
  };
  risks: {
    rating: Rating;
    summary: string;
    rows: { risk: string; likelihood: Level; impact: Level; response: string }[];
  };
  recommendation: { verdict: Verdict; summary: string; conditions: string[] };
}

export interface Analysis {
  id: string;
  createdAt: string;
  isPlaceholder: boolean;
  brief: Brief;
  report: Report;
}

export interface AnalysisSummary {
  id: string;
  createdAt: string;
  isPlaceholder: boolean;
  productName: string;
  targetCountry: string;
  businessModel: BusinessModel;
  currency: string;
  verdict: Verdict;
  unit: UnitEconomics;
}
