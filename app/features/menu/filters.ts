import { type MenuCategory, type MenuItem, menuCategories } from "../../content/menu";

export interface MenuFilters {
  query: string;
  category: MenuCategory | null;
}

export const emptyFilters: MenuFilters = { query: "", category: null };

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

export function parseFilters(params: URLSearchParams): MenuFilters {
  return {
    query: (params.get("q") ?? "").trim(),
    category: menuCategories.find(({ id }) => id === params.get("categoria"))?.id ?? null,
  };
}

export function serializeFilters({ query, category }: MenuFilters) {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query.trim());
  if (category) params.set("categoria", category);
  return params;
}

export function filterMenu(items: readonly MenuItem[], { query, category }: MenuFilters) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);

  return items.filter((item) => {
    if (category && item.category !== category) return false;

    const searchable = normalize([item.name, item.description, ...item.ingredients].join(" "));
    return terms.every((term) => searchable.includes(term));
  });
}
