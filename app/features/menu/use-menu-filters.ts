import { useSyncExternalStore } from "react";
import { useSearchParams } from "react-router";

import { emptyFilters, type MenuFilters, parseFilters, serializeFilters } from "./filters";

const subscribe = () => () => undefined;

function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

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
