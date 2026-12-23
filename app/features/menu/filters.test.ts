import { describe, expect, it } from "vitest";

import { menuItems } from "../../content/menu";
import { emptyFilters, filterMenu, parseFilters, serializeFilters } from "./filters";

const idsFor = (search: string) =>
  filterMenu(menuItems, parseFilters(new URLSearchParams(search))).map(({ id }) => id);

describe("filtros do cardápio", () => {
  it("mostra todos os itens sem critérios", () => {
    expect(filterMenu(menuItems, emptyFilters)).toHaveLength(24);
  });

  it("ignora acentos e maiúsculas e procura nos ingredientes", () => {
    expect(idsFor("q=TIRAMISU")).toEqual(["tiramisu-bellora"]);
    expect(idsFor("q=acafrao")).toEqual(["risotto-zafferano"]);
  });

  it("exige todos os termos da busca", () => {
    expect(idsFor("q=cogumelos vinho")).toEqual(["pappardelle-funghi"]);
  });

  it("combina busca e categoria", () => {
    expect(idsFor("q=limao&categoria=acompanhamentos")).toEqual(["broccolini-gremolata"]);
  });

  it("não marca pratos com carne ou peixe como sem carne", () => {
    const meatless = menuItems.filter(({ tags }) => tags?.includes("sem-carne"));
    const ids = meatless.map(({ id }) => id);
    for (const id of ["crudo-atum-laranja", "tagliatelle-ragu-bianco", "robalo-funcho"]) {
      expect(ids).not.toContain(id);
    }
  });

  it("ignora parâmetros inválidos", () => {
    expect(parseFilters(new URLSearchParams("categoria=pizza&z=1"))).toEqual(emptyFilters);
  });

  it("remove valores vazios da URL e preserva os válidos", () => {
    expect(serializeFilters(emptyFilters).toString()).toBe("");
    const filters = parseFilters(new URLSearchParams("q=lim%C3%A3o&categoria=sobremesas"));
    expect(parseFilters(serializeFilters(filters))).toEqual(filters);
  });
});
