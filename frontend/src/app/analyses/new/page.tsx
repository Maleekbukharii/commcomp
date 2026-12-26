import type { Metadata } from "next";
import { AnalysisForm } from "@/components/analysis-form";

export const metadata: Metadata = { title: "New analysis" };

export default function NewAnalysisPage() {
  return <AnalysisForm />;
}
