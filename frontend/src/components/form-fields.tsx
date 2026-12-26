import type { ComponentProps, ReactNode } from "react";

const control =
  "min-h-11 w-full rounded-lg border bg-surface px-3 py-2 text-base sm:text-sm placeholder:text-[#6b7a84]";

function controlClass(error?: string) {
  return `${control} ${error ? "border-danger" : "border-line-strong"}`;
}

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
}

function describedBy({ id, hint, error }: FieldProps) {
  return (
    [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") ||
    undefined
  );
}

function Field({ children, ...f }: FieldProps & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={f.id} className="mb-1.5 block text-sm font-semibold">
        {f.label}
        {f.optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {f.hint && (
        <p id={`${f.id}-hint`} className="mt-1.5 text-sm text-muted">{f.hint}</p>
      )}
      {f.error && (
        <p id={`${f.id}-error`} className="mt-1.5 text-sm font-medium text-danger">
          {f.error}
        </p>
      )}
    </div>
  );
}

export function TextField({
  id, label, hint, error, optional, prefix, ...input
}: FieldProps & Omit<ComponentProps<"input">, "id" | "prefix"> & { prefix?: string }) {
  const field = { id, label, hint, error, optional };
  return (
    <Field {...field}>
      <div className="relative">
        {prefix && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-muted"
          >
            {prefix}
          </span>
        )}
        <input
          id={id}
          name={id}
          aria-invalid={!!error}
          aria-describedby={describedBy(field)}
          className={`${controlClass(error)} ${prefix ? "pl-13" : ""}`}
          {...input}
        />
      </div>
    </Field>
  );
}

export function TextArea({
  id, label, hint, error, optional, ...input
}: FieldProps & Omit<ComponentProps<"textarea">, "id">) {
  const field = { id, label, hint, error, optional };
  return (
    <Field {...field}>
      <textarea
        id={id}
        name={id}
        rows={4}
        aria-invalid={!!error}
        aria-describedby={describedBy(field)}
        className={controlClass(error)}
        {...input}
      />
    </Field>
  );
}

export function SelectField({
  id, label, hint, error, optional, children, ...input
}: FieldProps & Omit<ComponentProps<"select">, "id">) {
  const field = { id, label, hint, error, optional };
  return (
    <Field {...field}>
      <select
        id={id}
        name={id}
        aria-invalid={!!error}
        aria-describedby={describedBy(field)}
        className={controlClass(error)}
        {...input}
      >
        {children}
      </select>
    </Field>
  );
}

export function RadioGroup<T extends string>({
  name, legend, options, value, onChange, columns,
}: {
  name: string;
  legend: string;
  options: { value: T; label: string; hint: string }[];
  value: T;
  onChange: (value: T) => void;
  columns: string;
}) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-semibold">{legend}</legend>
      <div className={`grid gap-3 ${columns}`}>
        {options.map((o) => (
          <label
            key={o.value}
            className="flex cursor-pointer gap-3 rounded-lg border border-line-strong p-3.5 has-checked:border-brand has-checked:bg-brand-soft has-checked:ring-1 has-checked:ring-brand has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand"
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="mt-0.5 size-4 shrink-0 accent-brand outline-none"
            />
            <span className="text-sm">
              <span className="block font-semibold">{o.label}</span>
              <span className="mt-0.5 block text-muted">{o.hint}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
