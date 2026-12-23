interface ControlProps {
  id: string;
  className: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
}

interface FormFieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string | undefined;
  children: (control: ControlProps) => React.ReactNode;
}

export function FormField({ id, label, hint, error, children }: FormFieldProps) {
  const hintId = hint ? `${id}-dica` : null;
  const errorId = error ? `${id}-erro` : null;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ");

  return (
    <div>
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      {hintId ? (
        <p id={hintId} className="mt-1 text-sm">
          {hint}
        </p>
      ) : null}
      <div className="mt-2">
        {children({
          id,
          className: "field",
          "aria-invalid": Boolean(error),
          "aria-describedby": describedBy || undefined,
        })}
      </div>
      {errorId ? (
        <p id={errorId} className="mt-2 font-medium text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
