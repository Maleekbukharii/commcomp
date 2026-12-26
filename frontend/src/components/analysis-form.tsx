"use client";

import { Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";
import { ApiError, createAnalysis, toFormErrors } from "@/lib/api";
import {
  BUDGET_TYPES,
  BUSINESS_MODELS,
  COUNTRIES,
  CURRENCIES,
  MAX_COMPETITORS,
} from "@/lib/form-options";
import type { BriefForm } from "@/lib/types";
import { type BriefErrors, validateBrief } from "@/lib/validate-brief";
import { RadioGroup, SelectField, TextArea, TextField } from "./form-fields";
import { MarginPreview } from "./margin-preview";
import { buttonPrimary } from "./ui";

const EMPTY_BRIEF: BriefForm = {
  productName: "",
  productDescription: "",
  targetCountry: "",
  targetAudience: "",
  currency: "USD",
  sellingPrice: "",
  unitCost: "",
  budget: "",
  budgetType: "strict",
  businessModel: "D2C",
  websiteUrl: "",
  competitorUrls: [""],
};

function FormSection({ title, text, children }: {
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-5 p-5 sm:p-8">
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted">{text}</p>
      </div>
      {children}
    </section>
  );
}

export function AnalysisForm() {
  const [brief, setBrief] = useState(EMPTY_BRIEF);
  const [errors, setErrors] = useState<BriefErrors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const created = useRef(false);
  const router = useRouter();

  // Next.js keeps this page in memory after leaving it. Keep unfinished drafts,
  // but start fresh once the analysis has been created.
  useLayoutEffect(
    () => () => {
      if (!created.current) return;
      created.current = false;
      setBrief(EMPTY_BRIEF);
      setSubmitting(false);
    },
    [],
  );

  function update<K extends keyof BriefForm>(key: K, value: BriefForm[K]) {
    setBrief((b) => ({ ...b, [key]: value }));
    clearError(key);
  }

  function clearError(key: string) {
    setErrors((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function setCompetitor(index: number, url: string) {
    setBrief((b) => ({
      ...b,
      competitorUrls: b.competitorUrls.map((u, i) => (i === index ? url : u)),
    }));
    clearError(`competitorUrl-${index}`);
  }

  function removeCompetitor(index: number) {
    setBrief((b) => ({
      ...b,
      competitorUrls: b.competitorUrls.filter((_, i) => i !== index),
    }));
    // Positions shift after a removal, so old messages would point at the wrong row.
    setErrors((current) =>
      Object.fromEntries(
        Object.entries(current).filter(([k]) => !k.startsWith("competitorUrl-")),
      ),
    );
  }

  function showErrors(found: BriefErrors) {
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) document.getElementById(first)?.focus();
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (submitting) return;
    setFormError("");
    const found = validateBrief(brief);
    showErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      const analysis = await createAnalysis(brief);
      created.current = true;
      router.push(`/analyses/${analysis.id}`);
    } catch (error) {
      setSubmitting(false);
      if (error instanceof ApiError) {
        setFormError(error.message);
        showErrors(toFormErrors(error));
      } else {
        setFormError("Something went wrong. Try again.");
      }
    }
  }

  const errorCount = Object.keys(errors).length;
  const text = (key: "productName" | "targetAudience" | "sellingPrice" | "unitCost" | "budget" | "websiteUrl") => ({
    id: key,
    value: brief[key],
    error: errors[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => update(key, e.target.value),
  });
  const money = {
    type: "number",
    inputMode: "decimal",
    min: 0,
    step: "any",
    prefix: brief.currency,
  } as const;

  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">New analysis</h1>
      <p className="mt-2 max-w-xl text-muted">
        Tell us what you want to sell and what you can spend. Rough numbers are
        fine if you don&apos;t have exact ones yet. Reports are placeholders for
        now, so nothing will be researched.
      </p>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="divide-y divide-line rounded-xl border border-line bg-surface shadow-panel"
        >
          <FormSection title="Product" text="What it is, and what makes it different.">
            <TextField
              {...text("productName")}
              label="Product name"
              maxLength={120}
              placeholder="Collapsible travel kettle"
              autoComplete="off"
            />
            <TextArea
              id="productDescription"
              label="Product description"
              maxLength={5000}
              hint="Include the main features, materials and the problem it solves."
              value={brief.productDescription}
              error={errors.productDescription}
              onChange={(e) => update("productDescription", e.target.value)}
            />
          </FormSection>

          <FormSection title="Market" text="Where you'll sell it, and to whom.">
            <SelectField
              id="targetCountry"
              label="Target country"
              value={brief.targetCountry}
              error={errors.targetCountry}
              onChange={(e) => update("targetCountry", e.target.value)}
            >
              <option value="">Choose a country</option>
              {COUNTRIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </SelectField>
            <TextField
              {...text("targetAudience")}
              label="Target audience"
              maxLength={300}
              placeholder="Frequent travelers aged 25 to 45"
              autoComplete="off"
            />
            <RadioGroup
              name="businessModel"
              legend="Business model"
              options={BUSINESS_MODELS}
              value={brief.businessModel}
              onChange={(v) => update("businessModel", v)}
              columns="sm:grid-cols-3"
            />
          </FormSection>

          <FormSection title="Money" text="All amounts use the currency you pick here.">
            <SelectField
              id="currency"
              label="Currency"
              value={brief.currency}
              onChange={(e) => update("currency", e.target.value)}
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code}, {c.name}
                </option>
              ))}
            </SelectField>
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                {...text("sellingPrice")}
                {...money}
                label="Selling price"
                hint="What a customer pays for one unit."
              />
              <TextField
                {...text("unitCost")}
                {...money}
                label="Unit cost"
                hint="What you pay to make or buy one unit."
              />
            </div>
            <TextField
              {...text("budget")}
              {...money}
              label="Initial investment budget"
              hint="Everything you can put in before the first sale."
            />
            <RadioGroup
              name="budgetType"
              legend="How firm is this budget?"
              options={BUDGET_TYPES}
              value={brief.budgetType}
              onChange={(v) => update("budgetType", v)}
              columns="sm:grid-cols-2"
            />
          </FormSection>

          <FormSection title="Links" text="Add these if you have them. You can leave them blank.">
            <TextField
              {...text("websiteUrl")}
              label="Your website"
              optional
              inputMode="url"
              autoComplete="url"
              placeholder="example.com"
            />
            <div className="space-y-4">
              {brief.competitorUrls.map((url, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <TextField
                      id={`competitorUrl-${i}`}
                      label={`Competitor ${i + 1} website`}
                      optional
                      inputMode="url"
                      autoComplete="off"
                      placeholder="example.com"
                      value={url}
                      error={errors[`competitorUrl-${i}`]}
                      onChange={(e) => setCompetitor(i, e.target.value)}
                    />
                  </div>
                  {brief.competitorUrls.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeCompetitor(i)}
                      aria-label={`Remove competitor ${i + 1}`}
                      className="mt-6.5 grid size-11 shrink-0 place-items-center rounded-lg text-muted hover:bg-canvas hover:text-danger"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
              {brief.competitorUrls.length < MAX_COMPETITORS && (
                <button
                  type="button"
                  onClick={() => update("competitorUrls", [...brief.competitorUrls, ""])}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-brand hover:text-brand-dark"
                >
                  <Plus className="size-4" aria-hidden="true" />
                  Add another competitor
                </button>
              )}
            </div>
          </FormSection>

          <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:px-8">
            <p role="status" className="text-sm font-medium text-danger sm:max-w-sm">
              {formError ||
                (errorCount > 0 &&
                  `${errorCount} ${errorCount === 1 ? "field needs" : "fields need"} attention.`)}
            </p>
            <button
              type="submit"
              aria-disabled={submitting}
              className={`${buttonPrimary} w-full aria-disabled:opacity-60 sm:w-auto`}
            >
              {submitting ? "Creating analysis…" : "Create analysis"}
            </button>
          </div>
        </form>

        <aside aria-label="Margin preview" className="lg:sticky lg:top-10">
          <MarginPreview brief={brief} />
        </aside>
      </div>
    </>
  );
}
