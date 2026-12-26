import type { Analysis, AnalysisSummary, Brief, BriefForm } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

export class ApiError extends Error {
  constructor(
    message: string,
    /** 0 means the backend couldn't be reached. */
    readonly status: number,
    readonly fields: { field: string; message: string }[] = [],
  ) {
    super(message);
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, { cache: "no-store", ...init });
  } catch {
    throw new ApiError(
      "Can't reach the MarketPilot backend. Start it, then try again.",
      0,
    );
  }
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(
      typeof body?.detail === "string"
        ? body.detail
        : "The backend returned an unexpected error.",
      response.status,
      body?.errors,
    );
  }
  return body as T;
}

export const listAnalyses = () => request<AnalysisSummary[]>("/api/analyses");

export const getAnalysis = (id: string) =>
  request<Analysis>(`/api/analyses/${encodeURIComponent(id)}`);

export function createAnalysis(form: BriefForm) {
  const brief: Brief = {
    productName: form.productName,
    description: form.productDescription,
    targetCountry: form.targetCountry,
    targetAudience: form.targetAudience,
    sellingPrice: Number(form.sellingPrice),
    productCost: Number(form.unitCost),
    initialBudget: Number(form.budget),
    currency: form.currency,
    businessModel: form.businessModel,
    budgetFlexibility: form.budgetType,
    websiteUrl: form.websiteUrl.trim() || null,
    competitorUrls: form.competitorUrls.filter((url) => url.trim()),
  };
  return request<Analysis>("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(brief),
  });
}

/** Backend field names that differ from the form's field ids. */
const FORM_FIELDS: Record<string, string> = {
  description: "productDescription",
  productCost: "unitCost",
  initialBudget: "budget",
};

export function toFormErrors(error: ApiError): Record<string, string> {
  return Object.fromEntries(
    error.fields.map(({ field, message }) => [FORM_FIELDS[field] ?? field, message]),
  );
}
