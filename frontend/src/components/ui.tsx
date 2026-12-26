import { CircleAlert, CircleCheck, CircleDashed, CircleX, FlaskConical } from "lucide-react";
import type { Verdict } from "@/lib/types";

export const buttonPrimary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-dark";
export const buttonSecondary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-5 text-sm font-semibold hover:bg-canvas";

export function MockTag() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded bg-notice px-2 py-1 text-xs font-medium text-notice-ink">
      <FlaskConical className="size-3.5" aria-hidden="true" />
      Mock data
    </span>
  );
}

const VERDICTS = {
  Go: { icon: CircleCheck, color: "text-[#00704f]" },
  "Go with conditions": { icon: CircleAlert, color: "text-[#8a5300]" },
  "No-go": { icon: CircleX, color: "text-danger" },
  "Not assessed": { icon: CircleDashed, color: "text-muted" },
};

export function VerdictLabel({ verdict }: { verdict: Verdict }) {
  const { icon: Icon, color } = VERDICTS[verdict];
  return (
    <span className="inline-flex items-center gap-1.5 font-medium">
      <Icon className={`size-4 shrink-0 ${color}`} aria-hidden="true" />
      {verdict}
    </span>
  );
}
