import { type FormEvent, useEffect, useRef, useState } from "react";

import { reservationContent } from "../../content/pages";
import { useHydrated } from "../../lib/use-hydrated";
import { FormField } from "./form-field";
import {
  describeGuests,
  emptyReservation,
  maxGuests,
  maxNameLength,
  maxNotesLength,
  type ReservationErrors,
  type ReservationField,
  type ReservationValues,
  reservationTimes,
  toDateInputValue,
  validateReservation,
} from "./validation";

const fieldIds: Record<ReservationField, string> = {
  name: "reserva-nome",
  date: "reserva-data",
  time: "reserva-horario",
  guests: "reserva-pessoas",
  notes: "reserva-observacoes",
};

const fieldOrder: readonly ReservationField[] = ["name", "date", "time", "guests", "notes"];

interface ReservationFormProps {
  focusOnMount: boolean;
  onComplete: (values: ReservationValues) => void;
}

export function ReservationForm({ focusOnMount, onComplete }: ReservationFormProps) {
  const hydrated = useHydrated();
  const [values, setValues] = useState(emptyReservation);
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [failedAttempts, setFailedAttempts] = useState(0);
  const summaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (focusOnMount) document.getElementById(fieldIds.name)?.focus();
  }, [focusOnMount]);

  useEffect(() => {
    if (failedAttempts > 0) summaryRef.current?.focus();
  }, [failedAttempts]);

  function updateField(field: ReservationField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validateReservation(values, toDateInputValue(new Date()));
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) setFailedAttempts((count) => count + 1);
    else onComplete(values);
  }

  const invalidFields = fieldOrder.filter((field) => errors[field]);

  return (
    <form noValidate autoComplete="off" onSubmit={handleSubmit} className="space-y-6">
      <h2 className="font-display text-heading text-olive-900">{reservationContent.formTitle}</h2>

      {invalidFields.length > 0 ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="group"
          aria-labelledby="reserva-erros"
          className="border-2 border-error bg-surface p-5"
        >
          <h3 id="reserva-erros" className="font-medium">
            Revise os campos abaixo
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {invalidFields.map((field) => (
              <li key={field}>
                <a
                  href={`#${fieldIds[field]}`}
                  className="underline underline-offset-4"
                  onClick={(event) => {
                    event.preventDefault();
                    document.getElementById(fieldIds[field])?.focus();
                  }}
                >
                  {errors[field]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <FormField id={fieldIds.name} label="Nome" error={errors.name}>
        {(control) => (
          <input
            {...control}
            type="text"
            required
            maxLength={maxNameLength}
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
          />
        )}
      </FormField>

      <div className="grid gap-6 sm:grid-cols-3">
        <FormField id={fieldIds.date} label="Data" error={errors.date}>
          {(control) => (
            <input
              {...control}
              type="date"
              required
              min={hydrated ? toDateInputValue(new Date()) : undefined}
              value={values.date}
              onChange={(event) => updateField("date", event.target.value)}
            />
          )}
        </FormField>
        <FormField id={fieldIds.time} label="Horário" error={errors.time}>
          {(control) => (
            <select
              {...control}
              required
              value={values.time}
              onChange={(event) => updateField("time", event.target.value)}
            >
              <option value="">Escolha</option>
              {reservationTimes.map((time) => (
                <option key={time}>{time}</option>
              ))}
            </select>
          )}
        </FormField>
        <FormField id={fieldIds.guests} label="Pessoas" error={errors.guests}>
          {(control) => (
            <select
              {...control}
              required
              value={values.guests}
              onChange={(event) => updateField("guests", event.target.value)}
            >
              <option value="">Escolha</option>
              {Array.from({ length: maxGuests }, (_, index) => index + 1).map((guests) => (
                <option key={guests} value={guests}>
                  {describeGuests(guests)}
                </option>
              ))}
            </select>
          )}
        </FormField>
      </div>

      <FormField
        id={fieldIds.notes}
        label="Observações (opcional)"
        hint={`Até ${maxNotesLength} caracteres. Conte se é uma data especial.`}
        error={errors.notes}
      >
        {(control) => (
          <textarea
            {...control}
            rows={3}
            maxLength={maxNotesLength}
            value={values.notes}
            onChange={(event) => updateField("notes", event.target.value)}
          />
        )}
      </FormField>

      <div>
        <p className="text-sm">{reservationContent.notice}</p>
        <button type="submit" className="button-primary mt-4">
          Reservar mesa
        </button>
      </div>
    </form>
  );
}
