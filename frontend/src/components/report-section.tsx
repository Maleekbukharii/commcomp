import { MockTag } from "./ui";

export function ReportSection({ id, title, summary, children }: {
  id: string;
  title: string;
  summary: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-20 p-5 sm:p-8 lg:scroll-mt-4"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 id={`${id}-title`} className="text-2xl font-semibold tracking-tight">
          {title}
        </h2>
        <MockTag />
      </div>
      <p className="mb-8 mt-3 max-w-2xl leading-relaxed text-muted">{summary}</p>
      {children}
    </section>
  );
}
