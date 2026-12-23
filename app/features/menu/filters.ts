import {
  type MenuCategory,
  type MenuItem,
  type MenuTag,
  menuCategories,
  menuTags,
} from "../../content/menu";

export interface MenuFilters {
  query: string;
  category: MenuCategory | null;
  tags: readonly MenuTag[];
}

export const emptyFilters: MenuFilters = { query: "", category: null, tags: [] };

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

export function parseFilters(params: URLSearchParams): MenuFilters {
  const requestedTags = (params.get("atributos") ?? "").split(",");

  return {
    query: (params.get("q") ?? "").trim(),
    category: menuCategories.find(({ id }) => id === params.get("categoria"))?.id ?? null,
    tags: menuTags.map(({ id }) => id).filter((id) => requestedTags.includes(id)),
  };
}

export function serializeFilters({ query, category, tags }: MenuFilters) {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query.trim());
  if (category) params.set("categoria", category);
  if (tags.length > 0) params.set("atributos", tags.join(","));
  return params;
}

export function hasActiveFilters({ query, category, tags }: MenuFilters) {
  return query !== "" || category !== null || tags.length > 0;
}

export function filterMenu(items: readonly MenuItem[], { query, category, tags }: MenuFilters) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);

  return items.filter((item) => {
    if (category && item.category !== category) return false;
    if (!tags.every((tag) => item.tags?.includes(tag))) return false;

    const searchable = normalize([item.name, item.description, ...item.ingredients].join(" "));
    return terms.every((term) => searchable.includes(term));
  });
}
