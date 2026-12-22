import { RouteMetadata } from "../components/route-metadata";
import { RouteScaffold } from "../components/route-scaffold";

export default function GalleryRoute() {
  return (
    <>
      <RouteMetadata
        title="Galeria conceitual — Casa Bellora"
        description="Fundação da galeria fictícia sobre ambiente, preparo e gastronomia italiana contemporânea."
      />
      <RouteScaffold
        eyebrow="Atmosfera conceitual"
        title="Entre a cozinha e a mesa"
        description="As fotografias serão criadas em uma fase posterior."
      />
    </>
  );
}
