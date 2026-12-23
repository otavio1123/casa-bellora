export const reservationTimes = [
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
] as const;

export const maxGuests = 8;
export const maxNameLength = 60;
export const maxNotesLength = 200;

export interface ReservationValues {
  name: string;
  date: string;
  time: string;
  guests: string;
  notes: string;
}

export type ReservationField = keyof ReservationValues;
export type ReservationErrors = Partial<Record<ReservationField, string>>;

export const emptyReservation: ReservationValues = {
  name: "",
  date: "",
  time: "",
  guests: "",
  notes: "",
};

export function describeGuests(guests: number) {
  return guests === 1 ? "1 pessoa" : `${guests} pessoas`;
}

export function toDateInputValue(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function validateReservation(values: ReservationValues, today: string): ReservationErrors {
  const errors: ReservationErrors = {};
  const name = values.name.trim();
  const guests = Number(values.guests);

  if (name.length < 2) errors.name = "Informe um nome com pelo menos 2 letras.";
  else if (name.length > maxNameLength) {
    errors.name = `Use no máximo ${maxNameLength} caracteres no nome.`;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date)) errors.date = "Escolha uma data.";
  else if (values.date < today) errors.date = "Escolha a data de hoje ou uma data futura.";

  if (!reservationTimes.some((time) => time === values.time)) {
    errors.time = "Escolha um horário.";
  }

  if (!Number.isInteger(guests) || guests < 1 || guests > maxGuests) {
    errors.guests = "Escolha o número de pessoas.";
  }

  if (values.notes.length > maxNotesLength) {
    errors.notes = `Use no máximo ${maxNotesLength} caracteres nas observações.`;
  }

  return errors;
}
