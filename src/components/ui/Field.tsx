import { useId, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  prefix?: string;
}

export function Field({ label, error, prefix, className, id, ...rest }: FieldProps) {
  const auto = useId();
  const inputId = id ?? auto;
  return (
    <div className={className}>
      <label htmlFor={inputId} className="mb-1.5 block text-small font-semibold">
        {label}
      </label>
      <div
        className={cn(
          "flex min-h-12 items-center rounded-md border bg-surface transition focus-within:border-ink focus-within:ring-2 focus-within:ring-haldi",
          error ? "border-chili" : "border-line-strong"
        )}
      >
        {prefix && <span className="border-r border-line px-3 text-small font-semibold text-muted">{prefix}</span>}
        <input
          id={inputId}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-err` : undefined}
          className="min-h-12 w-full min-w-0 bg-transparent px-3 text-body outline-none placeholder:text-muted/70"
          {...rest}
        />
      </div>
      {error && (
        <p id={`${inputId}-err`} className="mt-1.5 text-small font-medium text-chili-deep">
          {error}
        </p>
      )}
    </div>
  );
}
