import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { runAxe } from "../test/axe";
import ReservationRoute from "./reservation";

function renderReservation() {
  const element = (
    <main>
      <ReservationRoute />
    </main>
  );
  const router = createMemoryRouter([{ path: "/reservas", element }], {
    initialEntries: ["/reservas"],
  });
  return { router, ...render(<RouterProvider router={router} />) };
}

async function fillValidReservation(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Nome"), "Bianca Fictícia");
  fireEvent.change(screen.getByLabelText("Data"), { target: { value: "2999-01-15" } });
  await user.selectOptions(screen.getByLabelText("Horário"), "20:00");
  await user.selectOptions(screen.getByLabelText("Pessoas"), "2");
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("reserva", () => {
  it("associa os erros aos campos, foca o resumo e preserva os valores", async () => {
    const user = userEvent.setup();
    const { container } = renderReservation();
    await user.type(screen.getByLabelText("Nome"), "Bianca");

    await user.click(screen.getByRole("button", { name: "Reservar mesa" }));

    expect(screen.getByRole("group", { name: "Revise os campos abaixo" })).toHaveFocus();
    expect(screen.getByLabelText("Nome")).toHaveValue("Bianca");
    expect(screen.getByLabelText("Data")).toHaveAccessibleDescription("Escolha uma data.");
    expect(screen.getByLabelText("Horário")).toBeInvalid();
    expect((await runAxe(container)).violations).toEqual([]);

    await user.click(screen.getByRole("link", { name: "Escolha um horário." }));
    expect(screen.getByLabelText("Horário")).toHaveFocus();
  });

  it("conclui sem enviar nem armazenar dados e permite recomeçar", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const requestSpy = vi.spyOn(XMLHttpRequest.prototype, "open");
    const storageSpy = vi.spyOn(Storage.prototype, "setItem");
    const { router } = renderReservation();

    await fillValidReservation(user);
    await user.click(screen.getByRole("button", { name: "Reservar mesa" }));

    expect(screen.getByRole("heading", { name: "Reserva concluída" })).toHaveFocus();
    expect(
      screen.getByText(/Mesa para 2 pessoas em 15 de janeiro de 2999, às 20:00, em nome de Bianca/),
    ).toBeInTheDocument();
    expect(screen.getByText(/nenhuma mesa foi reservada de verdade/)).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(requestSpy).not.toHaveBeenCalled();
    expect(storageSpy).not.toHaveBeenCalled();
    expect(document.cookie).toBe("");
    expect(router.state.location.search).toBe("");

    await user.click(screen.getByRole("button", { name: "Fazer outra reserva" }));
    expect(screen.getByLabelText("Nome")).toHaveValue("");
    expect(screen.getByLabelText("Nome")).toHaveFocus();
  });

  it("avisa antes do envio que a reserva é uma demonstração", () => {
    renderReservation();
    expect(
      screen.getByText(/nada é enviado, guardado ou reservado de verdade/),
    ).toBeInTheDocument();
  });

  it("não usa nomes de campo que um envio nativo colocaria na URL", () => {
    const { container } = renderReservation();
    expect(container.querySelectorAll("form [name]")).toHaveLength(0);
    expect(screen.queryByLabelText(/e-mail|telefone/i)).not.toBeInTheDocument();
  });
});
