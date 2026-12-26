import { MockTag } from "./ui";

export function ReportSection({ id, title, summary, mock, children }: {
  id: string;
  title: string;
  summary: string;
  mock: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-20 p-5 sm:p-8 lg:scroll-mt-4"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 id={`${id}-title`} className="text-xl font-semibold sm:text-2xl tracking-tight">
          {title}
        </h2>
        {mock && <MockTag />}
      </div>
      <p className="mb-8 mt-3 max-w-2xl leading-relaxed text-muted">{summary}</p>
      {children}
    </section>
  );
}
