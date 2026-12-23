import { useState } from "react";

import { Notice } from "../components/notice";
import { PageIntro } from "../components/page-intro";
import { Photo } from "../components/photo";
import { RouteMetadata } from "../components/route-metadata";
import { reservationContent } from "../content/pages";
import { ReservationForm } from "../features/reservation/reservation-form";
import { SimulationConfirmation } from "../features/reservation/simulation-confirmation";

export default function ReservationRoute() {
  const [completed, setCompleted] = useState(false);
  const [restarted, setRestarted] = useState(false);

  function restart() {
    setCompleted(false);
    setRestarted(true);
  }

  return (
    <>
      <RouteMetadata
        title="Simulação de reserva — Casa Bellora"
        description="Teste um formulário local de reserva demonstrativa. Nenhum dado é enviado ou armazenado."
      />
      <PageIntro
        eyebrow={reservationContent.eyebrow}
        title={reservationContent.title}
        description={reservationContent.introduction}
      >
        <Notice className="mt-8">{reservationContent.notice}</Notice>
      </PageIntro>

      <div className="container-page grid gap-12 pb-section lg:grid-cols-[minmax(0,6fr)_minmax(0,4fr)] lg:gap-20">
        <div>
          {completed ? (
            <SimulationConfirmation onRestart={restart} />
          ) : (
            <ReservationForm focusOnMount={restarted} onComplete={() => setCompleted(true)} />
          )}
        </div>
        <Photo id="F-17" className="aspect-[3/2] w-full self-start lg:aspect-[4/5]" />
      </div>

      <section aria-labelledby="como-funciona" className="bg-surface py-section">
        <div className="container-page">
          <h2 id="como-funciona" className="section-title">
            {reservationContent.stepsTitle}
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {reservationContent.steps.map((step, index) => (
              <li key={step.title} className="border-t border-line pt-5">
                <h3 className="font-display text-subheading text-olive-900">
                  {index + 1}. {step.title}
                </h3>
                <p className="mt-2 max-w-[45ch] leading-7">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
