import { Link } from "react-router";

import { PageIntro } from "../components/page-intro";
import { Photo } from "../components/photo";
import { RouteMetadata } from "../components/route-metadata";
import { TopicList } from "../components/topic-list";
import { historyContent, principles } from "../content/pages";

export default function HistoryRoute() {
  return (
    <>
      <RouteMetadata page="history" />
      <PageIntro eyebrow={historyContent.eyebrow} title={historyContent.title} />

      <Photo
        id="F-05"
        className="aspect-[3/2] w-full object-[center_60%] lg:aspect-[21/9]"
        sizes="100vw"
        priority
      />

      <section
        aria-label="A história"
        className="container-page grid gap-10 py-section lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20"
      >
        <p className="reveal self-start font-display text-heading text-olive-900 lg:sticky lg:top-12">
          {historyContent.opening}
        </p>
        <div className="max-w-[62ch] space-y-6 text-lg leading-8">
          {historyContent.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section aria-label="Manifesto" className="surface-dark bg-olive-900 py-section">
        <div className="container-page">
          <p className="reveal max-w-[28ch] font-display text-title text-balance">
            {historyContent.manifesto}
          </p>
        </div>
      </section>

      <section aria-labelledby="principios" className="bg-surface py-section">
        <div className="container-page">
          <h2 id="principios" className="section-title">
            {historyContent.principlesTitle}
          </h2>
          <TopicList topics={principles} className="reveal mt-10 md:grid-cols-3" />
        </div>
      </section>

      <div className="container-page py-section">
        <div className="grid items-end gap-6 sm:grid-cols-[minmax(0,4fr)_minmax(0,3fr)] lg:gap-10">
          <div className="zoomable reveal">
            <Photo
              id="F-06"
              className="aspect-[4/3] w-full"
              sizes="(min-width: 1024px) 52vw, 58vw"
            />
          </div>
          <div className="arch zoomable reveal">
            <Photo
              id="F-07"
              className="aspect-[4/5] w-full"
              sizes="(min-width: 1024px) 38vw, 42vw"
            />
          </div>
        </div>
        <Link className="button-primary mt-12" to="/cardapio">
          Conhecer o cardápio
        </Link>
      </div>
    </>
  );
}
