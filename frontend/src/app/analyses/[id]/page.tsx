import type { Metadata } from "next";
import { Suspense } from "react";
import { ReportLoading, SavedReport } from "@/components/saved-report";

export const metadata: Metadata = { title: "Report" };

export default function ReportPage() {
  return (
    <Suspense fallback={<ReportLoading />}>
      <SavedReport />
    </Suspense>
  );
}
