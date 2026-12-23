import { useSearchParams } from "react-router";

import { useHydrated } from "../../lib/use-hydrated";
import { emptyFilters, type MenuFilters, parseFilters, serializeFilters } from "./filters";

export function useMenuFilters() {
  const hydrated = useHydrated();
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = hydrated ? parseFilters(searchParams) : emptyFilters;

  function updateFilters(changes: Partial<MenuFilters>, { replace = false } = {}) {
    setSearchParams((current) => serializeFilters({ ...parseFilters(current), ...changes }), {
      replace,
      preventScrollReset: true,
    });
  }

  return { filters, updateFilters };
}
