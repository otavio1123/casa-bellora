import { describe, expect, it } from "vitest";

import { emptyReservation, toDateInputValue, validateReservation } from "./validation";

const today = "2026-12-22";
const valid = { name: "Bianca", date: "2026-12-23", time: "20:00", guests: "2", notes: "" };

describe("validação da reserva simulada", () => {
  it("aceita dados válidos, inclusive para o mesmo dia", () => {
    expect(validateReservation(valid, today)).toEqual({});
    expect(validateReservation({ ...valid, date: today }, today)).toEqual({});
  });

  it("aponta todos os campos obrigatórios vazios", () => {
    expect(Object.keys(validateReservation(emptyReservation, today))).toEqual([
      "name",
      "date",
      "time",
      "guests",
    ]);
  });

  it.each([
    ["name", { name: " A " }],
    ["name", { name: "a".repeat(61) }],
    ["date", { date: "2026-12-21" }],
    ["time", { time: "03:00" }],
    ["guests", { guests: "0" }],
    ["guests", { guests: "9" }],
    ["guests", { guests: "1.5" }],
    ["notes", { notes: "a".repeat(201) }],
  ])("recusa %s inválido: %o", (field, change) => {
    expect(Object.keys(validateReservation({ ...valid, ...change }, today))).toEqual([field]);
  });

  it("usa a data local no formato do campo", () => {
    expect(toDateInputValue(new Date(2027, 0, 5, 23, 59))).toBe("2027-01-05");
  });
});
