import { RouteMetadata } from "../components/route-metadata";
import { RouteScaffold } from "../components/route-scaffold";

export default function ContactRoute() {
  return (
    <>
      <RouteMetadata
        title="Sobre este projeto — Casa Bellora"
        description="Conheça a fundação técnica do projeto conceitual Casa Bellora."
      />
      <RouteScaffold
        eyebrow="Sobre este projeto"
        title="Uma casa que existe apenas como conceito"
        description="Casa Bellora não possui endereço, telefone, e-mail comercial ou atendimento."
      />
    </>
  );
}
