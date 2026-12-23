import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, Outlet, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { SiteLayout } from "../components/layout/site-layout";
import { featuredItems, menuCategories, menuItems, previewItems } from "../content/menu";
import { formatPrice } from "../lib/format";
import { runAxe } from "../test/axe";
import ContactRoute from "./contact";
import GalleryRoute from "./gallery";
import HistoryRoute from "./history";
import HomeRoute from "./home";
import NotFoundRoute from "./not-found";
import PoliciesRoute from "./policies";
import ReservationRoute from "./reservation";

const pages = [
  { path: "/", Page: HomeRoute, heading: "Casa Bellora" },
  { path: "/historia", Page: HistoryRoute, heading: "Uma casa ao redor da mesa" },
  { path: "/galeria", Page: GalleryRoute, heading: "Entre a cozinha e a mesa" },
  { path: "/reservas", Page: ReservationRoute, heading: "Reserve sua mesa" },
  { path: "/contato", Page: ContactRoute, heading: "Gostou da Casa Bellora?" },
  { path: "/politicas", Page: PoliciesRoute, heading: "Privacidade e termos de uso" },
  { path: "*", Page: NotFoundRoute, heading: "Esta mesa não foi encontrada" },
];

function renderAt(url: string) {
  const router = createMemoryRouter(
    [
      {
        element: (
          <SiteLayout>
            <Outlet />
          </SiteLayout>
        ),
        children: pages.map(({ path, Page }) => ({ path, element: <Page /> })),
      },
    ],
    { initialEntries: [url] },
  );
  return render(<RouterProvider router={router} />);
}

describe("páginas institucionais", () => {
  it.each(pages)("$path tem um único título e nenhuma violação do axe", async (page) => {
    const { container } = renderAt(page.path === "*" ? "/nao-existe" : page.path);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1, name: page.heading })).toBeInTheDocument();
    const footer = within(screen.getByRole("contentinfo"));
    expect(footer.getByText(/O restaurante é fictício/)).toBeInTheDocument();
    expect(footer.getByRole("link", { name: /^LinkedIn de Otávio Ribeiro/ })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/otavio-ramos-dev",
    );
    expect((await runAxe(container)).violations).toEqual([]);
  });

  it("a página inicial mostra os destaques com os dados do cardápio", () => {
    renderAt("/");
    const section = screen.getByRole("region", { name: "Da nossa mesa" });

    expect(featuredItems).toHaveLength(3);
    for (const item of featuredItems) {
      const card = within(section).getByRole("heading", { name: item.name }).closest("article");
      expect(card?.textContent).toContain(formatPrice(item.priceInCents));
    }
  });

  it("a página inicial mostra a prévia com nomes e preços do cardápio", () => {
    renderAt("/");
    const section = screen.getByRole("region", { name: "Do primeiro pão ao último gole" });
    const rows = within(section).getAllByRole("listitem");

    expect(rows.map((row) => row.textContent)).toEqual(
      previewItems.map((item) => `${item.name} ${formatPrice(item.priceInCents)}`),
    );
    expect(rows).toHaveLength(8);
  });

  it("o contato leva ao autor e não inventa canais do restaurante", () => {
    const { container } = renderAt("/contato");
    expect(container.querySelector('a[href^="tel:"], a[href^="mailto:"], form')).toBeNull();
    expect(screen.getByRole("link", { name: /^Falar com Otávio Ribeiro/ })).toBeInTheDocument();
  });

  it("a 404 leva de volta ao início e move o foco para o conteúdo", async () => {
    renderAt("/nao-existe");
    const main = screen.getByRole("main");
    expect(within(main).getByRole("link", { name: "Explorar o cardápio" })).toHaveAttribute(
      "href",
      "/cardapio",
    );

    await userEvent.click(within(main).getByRole("link", { name: "Voltar ao início" }));

    expect(screen.getByRole("heading", { level: 1, name: "Casa Bellora" })).toBeInTheDocument();
    expect(main).toHaveFocus();
  });
});

describe("dados do cardápio", () => {
  it("tem 24 itens únicos distribuídos nas seis categorias", () => {
    expect(new Set(menuItems.map((item) => item.id)).size).toBe(24);
    expect(menuItems).toHaveLength(24);
    expect(new Set(menuItems.map((item) => item.category)).size).toBe(menuCategories.length);
  });
});
