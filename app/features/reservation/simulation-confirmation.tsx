import { Check } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link } from "react-router";

import { reservationContent } from "../../content/pages";

export function SimulationConfirmation({ onRestart }: { onRestart: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="border-t-2 border-gold-500 pt-8">
      <Check aria-hidden="true" className="size-10 text-olive-900" />
      <h2 ref={headingRef} tabIndex={-1} className="section-title mt-5">
        {reservationContent.success.title}
      </h2>
      <p className="mt-4 max-w-[48ch] text-lg leading-8">{reservationContent.success.text}</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
        <button type="button" className="button-primary" onClick={onRestart}>
          Iniciar nova simulação
        </button>
        <Link className="text-link" to="/cardapio">
          Explorar o cardápio
        </Link>
      </div>
    </div>
  );
}
