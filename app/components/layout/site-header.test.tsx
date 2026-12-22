import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router";
import { describe, expect, it } from "vitest";

import { runAxe } from "../../test/axe";
import { SiteHeader } from "./site-header";

describe("SiteHeader", () => {
  it("abre pelo teclado, fecha com Escape e restaura o foco", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <SiteHeader />
      </MemoryRouter>,
    );

    const trigger = screen.getByRole("button", { name: "Abrir menu" });
    await user.click(trigger);

    const mobileNavigation = screen.getByRole("navigation", { name: "Navegação mobile" });
    expect(within(mobileNavigation).getByRole("link", { name: "Início" })).toHaveFocus();

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("navigation", { name: "Navegação mobile" })).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("não possui violações automatizadas de acessibilidade no estado fechado", async () => {
    const { container } = render(
      <MemoryRouter>
        <SiteHeader />
      </MemoryRouter>,
    );

    const results = await runAxe(container);
    expect(results.violations).toHaveLength(0);
  });

  it("navega no cliente sem recarregar o documento", async () => {
    const user = userEvent.setup();

    function LocationProbe() {
      return <output aria-label="Rota atual">{useLocation().pathname}</output>;
    }

    render(
      <MemoryRouter>
        <SiteHeader />
        <LocationProbe />
      </MemoryRouter>,
    );

    const primaryNavigation = screen.getByRole("navigation", { name: "Navegação principal" });
    await user.click(within(primaryNavigation).getByRole("link", { name: "História" }));

    expect(screen.getByRole("status", { name: "Rota atual" })).toHaveTextContent("/historia");
  });
});
