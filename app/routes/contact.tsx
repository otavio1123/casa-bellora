import { Link } from "react-router";

import { Notice } from "../components/notice";
import { PageIntro } from "../components/page-intro";
import { RouteMetadata } from "../components/route-metadata";
import { TopicList } from "../components/topic-list";
import { contactContent } from "../content/pages";

export default function ContactRoute() {
  return (
    <>
      <RouteMetadata
        title="Sobre este projeto — Casa Bellora"
        description="Saiba como o conceito Casa Bellora explora design editorial, acessibilidade e desenvolvimento frontend."
      />
      <PageIntro
        eyebrow={contactContent.eyebrow}
        title={contactContent.title}
        description={contactContent.body}
      >
        <Notice className="mt-8">{contactContent.notice}</Notice>
      </PageIntro>

      <section aria-labelledby="temas" className="bg-surface py-section">
        <div className="container-page">
          <h2 id="temas" className="section-title">
            {contactContent.topicsTitle}
          </h2>
          <TopicList topics={contactContent.topics} className="mt-10 md:grid-cols-3" />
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
