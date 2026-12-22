import { RouteMetadata } from "../components/route-metadata";
import { RouteScaffold } from "../components/route-scaffold";

export default function HomeRoute() {
  return (
    <>
      <RouteMetadata
        title="Casa Bellora — Restaurante italiano fictício"
        description="Projeto conceitual de restaurante italiano com narrativa editorial e experiência digital acessível."
      />
      <RouteScaffold
        eyebrow="Projeto conceitual · Ristorante italiano fictício"
        title="Casa Bellora"
        description="Onde o tempo encontra a mesa."
      />
    </>
  );
}
