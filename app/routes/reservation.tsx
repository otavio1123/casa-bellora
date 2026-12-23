import { useState } from "react";

import { PageIntro } from "../components/page-intro";
import { Photo } from "../components/photo";
import { RouteMetadata } from "../components/route-metadata";
import { reservationContent } from "../content/pages";
import { ReservationConfirmation } from "../features/reservation/reservation-confirmation";
import { ReservationForm } from "../features/reservation/reservation-form";
import type { ReservationValues } from "../features/reservation/validation";

export default function ReservationRoute() {
  const [reservation, setReservation] = useState<ReservationValues | null>(null);
  const [restarted, setRestarted] = useState(false);

  function restart() {
    setReservation(null);
    setRestarted(true);
  }

  return (
    <>
      <RouteMetadata
        title="Reservas — Casa Bellora"
        description="Escolha data, horário e número de pessoas. Demonstração de portfólio, sem reserva real."
      />
      <PageIntro
        eyebrow={reservationContent.eyebrow}
        title={reservationContent.title}
        description={reservationContent.introduction}
      />

      <div className="container-page grid gap-12 py-section lg:grid-cols-[minmax(0,6fr)_minmax(0,4fr)] lg:gap-20">
        <div>
          {reservation ? (
            <ReservationConfirmation reservation={reservation} onRestart={restart} />
          ) : (
            <ReservationForm focusOnMount={restarted} onComplete={setReservation} />
          )}
        </div>
        <div className="arch zoomable mx-auto w-full max-w-sm self-start lg:max-w-none">
          <Photo id="F-17" className="aspect-[4/5] w-full" />
        </div>
      </div>

      <section aria-labelledby="como-funciona" className="bg-surface py-section">
        <div className="container-page">
          <h2 id="como-funciona" className="section-title">
            {reservationContent.stepsTitle}
          </h2>
          <ol className="reveal mt-10 grid gap-8 md:grid-cols-3">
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
