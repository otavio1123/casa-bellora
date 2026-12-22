import { RouteMetadata } from "../components/route-metadata";
import { RouteScaffold } from "../components/route-scaffold";

export default function HistoryRoute() {
  return (
    <>
      <RouteMetadata
        title="História conceitual — Casa Bellora"
        description="Uma casa italiana imaginada ao redor do tempo, da matéria e da mesa."
      />
      <RouteScaffold
        eyebrow="História conceitual"
        title="Uma casa imaginada ao redor da mesa"
        description="Esta história é fictícia e foi criada para um projeto de portfólio."
      />
    </>
  );
}
