import type { Metadata } from "next";
import { ReportView } from "@/components/report-view";
import { sampleBrief, sampleReport } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Sample report" };

export default function SampleReportPage() {
  return (
    <ReportView
      brief={sampleBrief}
      report={sampleReport}
      placeholder
      notice={
        <>
          <strong>This is a sample with mock data.</strong> Every figure,
          competitor and finding is invented to show the layout. Don&apos;t base
          decisions on it.
        </>
      }
    />
  );
}
