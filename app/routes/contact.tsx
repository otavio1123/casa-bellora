import { Link } from "react-router";

import { PageIntro } from "../components/page-intro";
import { RouteMetadata } from "../components/route-metadata";
import { TopicList } from "../components/topic-list";
import { contactContent } from "../content/pages";
import { author } from "../content/site";

export default function ContactRoute() {
  return (
    <>
      <RouteMetadata
        title="Contato — Casa Bellora"
        description="Conheça o projeto Casa Bellora e fale com quem desenvolveu o site."
      />
      <PageIntro
        eyebrow={contactContent.eyebrow}
        title={contactContent.title}
        description={contactContent.body}
      >
        <a
          className="button-inverse mt-9"
          href={author.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          Falar com {author.name} no LinkedIn <span className="sr-only">(abre em nova aba)</span>
        </a>
      </PageIntro>

      <section aria-labelledby="temas" className="bg-surface py-section">
        <div className="container-page">
          <h2 id="temas" className="section-title">
            {contactContent.topicsTitle}
          </h2>
          <TopicList topics={contactContent.topics} className="reveal mt-10 md:grid-cols-3" />
          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link className="button-primary" to="/">
              Voltar ao início
            </Link>
            <Link className="text-link" to="/politicas">
              Privacidade e termos
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
