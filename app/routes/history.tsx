import { Link } from "react-router";

import { Notice } from "../components/notice";
import { PageIntro } from "../components/page-intro";
import { Photo } from "../components/photo";
import { RouteMetadata } from "../components/route-metadata";
import { TopicList } from "../components/topic-list";
import { historyContent, principles } from "../content/pages";

export default function HistoryRoute() {
  return (
    <>
      <RouteMetadata
        title="História conceitual — Casa Bellora"
        description="Uma casa italiana imaginada ao redor do tempo, da matéria e da mesa. Projeto fictício de portfólio."
      />
      <PageIntro eyebrow={historyContent.eyebrow} title={historyContent.title}>
        <Notice className="mt-8">{historyContent.notice}</Notice>
      </PageIntro>

      <Photo id="F-05" className="aspect-[3/2] w-full lg:aspect-[21/9]" priority />

      <section
        aria-label="A história"
        className="container-page grid gap-12 py-section lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20"
      >
        <div className="max-w-[65ch] space-y-6 text-lg leading-8">
          <p className="font-display text-heading text-olive-900">{historyContent.opening}</p>
          {historyContent.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="self-start border-t-2 border-gold-500 pt-6 font-display text-heading text-brown-700 lg:sticky lg:top-12">
          {historyContent.manifesto}
        </p>
      </section>

      <section aria-labelledby="principios" className="bg-surface py-section">
        <div className="container-page">
          <h2 id="principios" className="section-title">
            {historyContent.principlesTitle}
          </h2>
          <TopicList topics={principles} className="mt-10 md:grid-cols-3" />
        </div>
      </section>

      <div className="container-page py-section">
        <div className="grid items-end gap-6 sm:grid-cols-[minmax(0,4fr)_minmax(0,3fr)] lg:gap-10">
          <Photo id="F-06" className="aspect-[4/3] w-full" />
          <Photo id="F-07" className="aspect-[4/5] w-full" />
        </div>
        <Link className="button-primary mt-12" to="/cardapio">
          Conhecer o cardápio demonstrativo
        </Link>
      </div>
    </>
  );
}
