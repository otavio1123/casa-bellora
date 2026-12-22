import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { runAxe } from "../test/axe";
import MenuRoute from "./menu";

describe("MenuRoute foundation", () => {
  it("restaura e atualiza a busca e a categoria pela query string", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={["/cardapio?q=gnocchi&categoria=paste-risotti"]}>
        <MenuRoute />
      </MemoryRouter>,
    );

    expect(
      await screen.findByText("Busca: gnocchi; categoria: paste-risotti."),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Aplicar query de teste" }));
    expect(screen.getByText("Busca: risotto; categoria: paste-risotti.")).toBeInTheDocument();
  });

  it("não possui violações automatizadas de acessibilidade no esqueleto", async () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/cardapio"]}>
        <MenuRoute />
      </MemoryRouter>,
    );

    await screen.findByText("Busca: nenhuma; categoria: todas.");
    const results = await runAxe(container);
    expect(results.violations).toHaveLength(0);
  });
});
