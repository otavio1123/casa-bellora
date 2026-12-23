import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

import { DishCard } from "../components/dish-card";
import { MenuPreview } from "../components/menu-preview";
import { Photo } from "../components/photo";
import { RouteMetadata } from "../components/route-metadata";
import { TopicList } from "../components/topic-list";
import { featuredItems, previewItems } from "../content/menu";
import { homeContent, principles } from "../content/pages";

export default function HomeRoute() {
  const { featured, menuPreview, history, ambience, reservation } = homeContent;

  return (
    <>
      <RouteMetadata page="home" />

      <section className="surface-dark bg-olive-900">
        <div className="container-page grid gap-12 pt-14 lg:min-h-[min(84vh,54rem)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:pt-16">
          <div className="self-center lg:pb-16">
            <h1 className="font-display text-display">{homeContent.title}</h1>
            <p className="mt-7 font-display text-title text-balance text-gold-500">
              {homeContent.slogan}
            </p>
            <p className="mt-6 max-w-[44ch] text-lg leading-8">{homeContent.introduction}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link className="button-inverse" to="/cardapio">
                Explorar o cardápio
              </Link>
              <Link className="text-link" to="/reservas">
                Reservar uma mesa
              </Link>
            </div>
          </div>
          <div className="arch-frame mx-auto w-full max-w-sm self-end lg:max-w-none">
            <div className="arch relative aspect-[4/5] lg:aspect-auto lg:h-[min(70vh,44rem)]">
              <Photo
                id="F-01"
                className="absolute inset-0 size-full object-[center_58%]"
                sizes="(min-width: 1024px) 38vw, (min-width: 640px) 24rem, 100vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="destaques" className="container-page py-section">
        <div className="reveal">
          <h2 id="destaques" className="section-title">
            {featured.title}
          </h2>
          <p className="mt-3 text-lg">{featured.text}</p>
        </div>
        <ul className="mt-10 grid gap-x-10 gap-y-8 sm:gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {featuredItems.map((item, index) => (
            <li key={item.id} className={index === 0 ? "reveal lg:row-span-2" : "reveal"}>
              <DishCard item={item} size={index === 0 ? "large" : "small"} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="previa" className="bg-surface py-section">
        <div className="container-page">
          <div className="reveal">
            <h2 id="previa" className="section-title">
              {menuPreview.title}
            </h2>
            <p className="mt-3 text-lg">{menuPreview.text}</p>
          </div>
          <MenuPreview items={previewItems} />
          <Link className="text-link mt-10" to="/cardapio">
            Ver cardápio completo
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      <section aria-label="Manifesto" className="surface-dark bg-olive-900 py-section">
        <div className="container-page">
          <p className="reveal max-w-[24ch] font-display text-statement text-balance">
            {homeContent.manifesto}
          </p>
        </div>
      </section>

      <section aria-labelledby="historia" className="py-section">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div className="arch zoomable reveal self-start">
            <Photo
              id="F-02"
              className="aspect-[4/5] w-full"
              sizes="(min-width: 1024px) 42vw, 100vw"
            />
          </div>
          <div className="reveal self-center">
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

      <section aria-labelledby="ambiente" className="bg-surface py-section">
        <div className="container-page">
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
            <div className="zoomable reveal aspect-[3/2] sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:aspect-auto">
              <Photo
                id="F-03"
                className="absolute inset-0 size-full object-[center_55%]"
                sizes="(min-width: 1024px) 60vw, 100vw"
              />
            </div>
            <div className="zoomable reveal">
              <Photo
                id="F-04"
                className="aspect-[4/3] w-full"
                sizes="(min-width: 1024px) 30vw, 50vw"
              />
            </div>
            <div className="zoomable reveal">
              <Photo
                id="F-17"
                className="aspect-[4/3] w-full"
                sizes="(min-width: 1024px) 30vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="reserva" className="surface-dark bg-brown-700">
        <div className="container-page flex flex-wrap items-center justify-between gap-8 py-16 lg:py-20">
          <div>
            <h2 id="reserva" className="font-display text-heading text-balance">
              {reservation.title}
            </h2>
            <p className="mt-3 max-w-[56ch] leading-7">{reservation.text}</p>
          </div>
          <Link className="button-inverse" to="/reservas">
            Reservar mesa
          </Link>
        </div>
      </section>
    </>
  );
}
