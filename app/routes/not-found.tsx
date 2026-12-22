import { RouteMetadata } from "../components/route-metadata";
import { RouteScaffold } from "../components/route-scaffold";

export default function NotFoundRoute() {
  return (
    <>
      <RouteMetadata
        title="Página não encontrada — Casa Bellora"
        description="Esta página não faz parte do projeto conceitual Casa Bellora."
      />
      <RouteScaffold
        eyebrow="Erro 404"
        title="Esta mesa não foi encontrada"
        description="Volte ao início ou explore o cardápio demonstrativo."
      />
    </>
  );
}
