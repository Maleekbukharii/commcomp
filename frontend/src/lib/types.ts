export type BusinessModel = "D2C" | "B2C" | "B2B";
export type BudgetType = "strict" | "flexible";

/** What the New analysis form collects. Numbers stay as text while editing. */
export interface BusinessBrief {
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

/** How one unit's selling price is used up. Values are per unit. */
export interface UnitEconomics {
  price: number;
  productCost: number;
  shippingAndFees: number;
  marketing: number;
}

export type Verdict = "Go" | "Go with conditions" | "No-go";

export interface AnalysisSummary {
  id: string;
  productName: string;
  country: string;
  businessModel: BusinessModel;
  verdict: Verdict;
  createdOn: string;
  unit: UnitEconomics;
  /** Set only when there is a report page to open. */
  href?: string;
}
