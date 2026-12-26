import type { BusinessBrief } from "./types";

/** Keys are form field ids, so the first error can be focused directly. */
export type BriefErrors = Record<string, string>;

function isWebAddress(input: string): boolean {
  const value = input.trim();
  if (/\s/.test(value)) return false;
  try {
    const url = new URL(/^[a-z]+:\/\//i.test(value) ? value : `https://${value}`);
    return (
      ["http:", "https:"].includes(url.protocol) &&
      /^[^.]+(\.[^.]+)+$/.test(url.hostname)
    );
  } catch {
    return false;
  }
}

export function validateBrief(brief: BusinessBrief): BriefErrors {
  const errors: BriefErrors = {};

  // Checked in on-screen order: the first error is the one that gets focus.
  if (!brief.productName.trim()) errors.productName = "Enter a product name.";
  if (brief.productDescription.trim().length < 20)
    errors.productDescription =
      "Describe the product in at least 20 characters.";
  if (!brief.targetCountry) errors.targetCountry = "Choose a country.";
  if (!brief.targetAudience.trim())
    errors.targetAudience = "Say who you expect to buy it.";
  if (!(Number(brief.sellingPrice) > 0))
    errors.sellingPrice = "Enter a price above 0.";
  if (brief.unitCost === "" || !(Number(brief.unitCost) >= 0))
    errors.unitCost = "Enter a cost of 0 or more.";
  if (!(Number(brief.budget) > 0)) errors.budget = "Enter a budget above 0.";

  const badUrl = "Enter a web address, such as example.com.";
  if (brief.websiteUrl.trim() && !isWebAddress(brief.websiteUrl))
    errors.websiteUrl = badUrl;
  brief.competitorUrls.forEach((url, i) => {
    if (url.trim() && !isWebAddress(url)) errors[`competitorUrl-${i}`] = badUrl;
  });

  return errors;
}
