import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

import { DishCard } from "../components/dish-card";
import { Photo } from "../components/photo";
import { RouteMetadata } from "../components/route-metadata";
import { TopicList } from "../components/topic-list";
import { featuredItems } from "../content/menu";
import { homeContent, principles } from "../content/pages";

export default function HomeRoute() {
  const { featured, history, ambience, reservation } = homeContent;

  return (
    <>
      <RouteMetadata
        title="Casa Bellora — Restaurante italiano fictício"
        description="Conheça Casa Bellora, um projeto conceitual de restaurante italiano com narrativa editorial e cardápio digital."
      />

      <section className="grid lg:min-h-[min(80vh,52rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="hero-copy">
          <p className="eyebrow">{homeContent.eyebrow}</p>
          <h1 className="mt-5 font-display text-display text-olive-900">{homeContent.title}</h1>
          <p className="mt-5 font-display text-heading text-brown-700">{homeContent.slogan}</p>
          <p className="mt-6 max-w-[48ch] text-lg leading-8">{homeContent.introduction}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link className="button-primary" to="/cardapio">
              Explorar o cardápio
            </Link>
            <Link className="text-link" to="/reservas">
              Simular uma reserva
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-auto">
          <Photo id="F-01" className="absolute inset-0 size-full" priority />
        </div>
      </section>

      <section aria-label="Manifesto" className="container-page py-section">
        <p className="mx-auto max-w-[26ch] text-center font-display text-title text-balance text-olive-900">
          {homeContent.manifesto}
        </p>
      </section>

      <section aria-labelledby="destaques" className="container-page pb-section">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <h2 id="destaques" className="section-title">
              {featured.title}
            </h2>
            <p className="mt-3">{featured.notice}</p>
          </div>
          <Link className="text-link" to="/cardapio">
            Ver cardápio completo
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featuredItems.map((item) => (
            <li key={item.id}>
              <DishCard item={item} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="historia" className="bg-surface py-section">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <Photo id="F-02" className="aspect-[4/5] w-full" />
          <div className="self-center">
            <h2 id="historia" className="section-title">
              {history.title}
            </h2>
            <p className="mt-6 max-w-[60ch] text-lg leading-8">{history.text}</p>
            <TopicList topics={principles} className="mt-10" />
            <Link className="text-link mt-9" to="/historia">
              Conhecer a história
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="ambiente" className="container-page py-section">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 id="ambiente" className="section-title">
            {ambience.title}
          </h2>
          <Link className="text-link" to="/galeria">
            Ver galeria
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr] lg:grid-rows-2">
          <div className="relative aspect-[3/2] sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:aspect-auto">
            <Photo id="F-03" className="absolute inset-0 size-full" />
          </div>
          <Photo id="F-04" className="aspect-square w-full lg:aspect-[4/3]" />
          <Photo id="F-17" className="aspect-square w-full lg:aspect-[4/3]" />
        </div>
      </section>

      <section aria-labelledby="reserva" className="bg-brown-700 text-cream-100">
        <div className="container-page flex flex-wrap items-center justify-between gap-8 py-16 lg:py-20">
          <div>
            <h2 id="reserva" className="font-display text-heading text-balance">
              {reservation.title}
            </h2>
            <p className="mt-3 max-w-[56ch] leading-7">{reservation.text}</p>
          </div>
          <Link className="button-inverse" to="/reservas">
            Simular reserva
          </Link>
        </div>
      </section>
    </>
  );
}
