import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { runAxe } from "../test/axe";
import MenuRoute from "./menu";

function renderMenu(url = "/cardapio") {
  const element = (
    <main>
      <MenuRoute />
    </main>
  );
  const router = createMemoryRouter([{ path: "/cardapio", element }], { initialEntries: [url] });
  return { router, ...render(<RouterProvider router={router} />) };
}

describe("cardápio", () => {
  it("mostra os 24 itens em seis categorias, sem violações do axe", async () => {
    const { container } = renderMenu();

    expect(screen.getByRole("status")).toHaveTextContent("24 opções");
    expect(screen.getAllByRole("button", { name: /^Ver detalhes/ })).toHaveLength(24);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(6);
    expect((await runAxe(container)).violations).toEqual([]);
  });

  it("restaura busca e categoria a partir da URL", () => {
    renderMenu("/cardapio?q=limao&categoria=bebidas");

    expect(screen.getByRole("searchbox")).toHaveValue("limao");
    expect(screen.getByRole("button", { name: "Bebidas" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("status")).toHaveTextContent("1 opção");
  });

  it("atualiza a URL, mostra o estado vazio e volta ao cardápio completo", async () => {
    const user = userEvent.setup();
    const { router } = renderMenu();

    await user.type(screen.getByRole("searchbox"), "robalo");
    expect(router.state.location.search).toBe("?q=robalo");
    expect(screen.getByRole("status")).toHaveTextContent("1 opção");

    await user.click(screen.getByRole("button", { name: "Sobremesas" }));
    expect(router.state.location.search).toBe("?q=robalo&categoria=sobremesas");
    expect(screen.getByRole("heading", { name: /Não encontramos/ })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Ver cardápio completo" }));
    expect(router.state.location.search).toBe("");
    expect(screen.getByRole("searchbox")).toHaveValue("");
    expect(screen.getByRole("status")).toHaveTextContent("24 opções");
  });

  it("abre os detalhes em um modal e devolve o foco ao fechar", async () => {
    const user = userEvent.setup();
    const { container } = renderMenu();
    const trigger = screen.getByRole("button", { name: "Ver detalhes de Tiramisù Bellora" });

    await user.click(trigger);

    const dialog = screen.getByRole("dialog", { name: "Tiramisù Bellora" });
    expect(within(dialog).getByText("mascarpone")).toBeInTheDocument();
    expect(within(dialog).getByText(/alergia ou restrição/)).toBeInTheDocument();
    expect((await runAxe(container)).violations).toEqual([]);

    await user.click(within(dialog).getByRole("button", { name: "Fechar detalhes" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});
