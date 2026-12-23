import { Link } from "react-router";

import { Photo } from "../components/photo";
import { RouteMetadata } from "../components/route-metadata";
import { notFoundContent } from "../content/pages";

export default function NotFoundRoute() {
  return (
    <>
      <RouteMetadata
        title="Página não encontrada — Casa Bellora"
        description="Esta página não faz parte do projeto conceitual Casa Bellora."
      />
      <section className="container-page grid items-center gap-12 py-section md:grid-cols-2 lg:gap-20">
        <div>
          <p className="eyebrow">{notFoundContent.eyebrow}</p>
          <h1 className="mt-4 font-display text-title text-balance text-olive-900">
            {notFoundContent.title}
          </h1>
          <p className="mt-6 max-w-[48ch] text-lg leading-8">{notFoundContent.body}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link className="button-primary" to="/">
              Voltar ao início
            </Link>
            <Link className="text-link" to="/cardapio">
              Explorar o cardápio
            </Link>
          </div>
        </div>
        <Photo id="F-20" className="aspect-square w-full max-w-md justify-self-center" />
      </section>
    </>
  );
}
