import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

import { RouteMetadata } from "../components/route-metadata";
import { RouteScaffold } from "../components/route-scaffold";

function QueryStringProbe() {
  const [hydrated, setHydrated] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) {
    return <p data-query-state="pending">Filtros disponíveis após a hidratação.</p>;
  }

  const query = searchParams.get("q") ?? "";
  const category = searchParams.get("categoria") ?? "";

  function applyTestQuery() {
    setSearchParams({ q: "risotto", categoria: "paste-risotti" });
  }

  return (
    <section aria-labelledby="query-spike-title">
      <h2 id="query-spike-title">Validação de query string</h2>
      <p data-query-state="ready">
        Busca: {query || "nenhuma"}; categoria: {category || "todas"}.
      </p>
      <button type="button" onClick={applyTestQuery}>
        Aplicar query de teste
      </button>
    </section>
  );
}

export default function MenuRoute() {
  return (
    <>
      <RouteMetadata
        title="Cardápio demonstrativo — Casa Bellora"
        description="Fundação do cardápio digital fictício da Casa Bellora, com preços demonstrativos em BRL."
      />
      <RouteScaffold
        eyebrow="Preços demonstrativos · BRL"
        title="Cardápio da casa"
        description="A implementação completa do cardápio pertence à Fase 05."
      >
        <QueryStringProbe />
      </RouteScaffold>
    </>
  );
}
