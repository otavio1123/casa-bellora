import { RouteMetadata } from "../components/route-metadata";
import { RouteScaffold } from "../components/route-scaffold";

export default function ReservationRoute() {
  return (
    <>
      <RouteMetadata
        title="Simulação de reserva — Casa Bellora"
        description="Fundação de um formulário local demonstrativo, sem envio ou armazenamento de dados."
      />
      <RouteScaffold
        eyebrow="Demonstração interativa"
        title="Simule sua reserva"
        description="Nenhum dado será enviado, armazenado ou usado para contato."
      />
    </>
  );
}
