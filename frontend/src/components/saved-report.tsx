"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback } from "react";
import { getAnalysis } from "@/lib/api";
import { useLoad } from "@/lib/use-load";
import { ReportView } from "./report-view";
import { buttonPrimary, buttonSecondary } from "./ui";

export function ReportLoading() {
  return <p role="status" className="text-muted">Loading report…</p>;
}

export function SavedReport() {
  const { id } = useParams<{ id: string }>();
  // The key gives each report its own state, so one never shows under another's address.
  return <LoadedReport key={id} id={id} />;
}

function LoadedReport({ id }: { id: string }) {
  const load = useCallback(() => getAnalysis(id), [id]);
  const { data, error, retry } = useLoad(load);

  if (error) {
    // 422 means the address doesn't contain a valid ID at all.
    const missing = error.status === 404 || error.status === 422;
    return (
      <div role="alert" className="max-w-lg">
        <h1 className="text-3xl font-bold tracking-tight">
          {missing ? "Report not found" : "This report didn't load"}
        </h1>
        <p className="mb-6 mt-3 text-muted">
          {missing
            ? "There is no saved report at this address. It may have been deleted from the reports folder."
            : error.message}
        </p>
        <div className="flex flex-wrap gap-3">
          {!missing && (
            <button type="button" onClick={retry} className={buttonPrimary}>
              Try again
            </button>
          )}
          <Link href="/" className={buttonSecondary}>Go to dashboard</Link>
        </div>
      </div>
    );
  }
  if (!data) return <ReportLoading />;

  return (
    <ReportView
      brief={data.brief}
      report={data.report}
      placeholder={data.isPlaceholder}
      notice={
        data.isPlaceholder && (
          <>
            <strong>This is a placeholder report.</strong> The price, unit cost
            and budget are yours. Everything else is an example, and nothing has
            been researched. Don&apos;t base decisions on it.
          </>
        )
      }
    />
  );
}
