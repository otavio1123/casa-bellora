import { PageIntro } from "../components/page-intro";
import { RouteMetadata } from "../components/route-metadata";
import { policiesContent } from "../content/pages";

export default function PoliciesRoute() {
  return (
    <>
      <RouteMetadata
        title="Privacidade e termos — Casa Bellora"
        description="Como o projeto fictício Casa Bellora trata privacidade, reservas simuladas e uso do conteúdo."
      />
      <PageIntro
        eyebrow={policiesContent.eyebrow}
        title={policiesContent.title}
        description={policiesContent.introduction}
      />
      <div className="container-page pb-section">
        {policiesContent.sections.map((section) => (
          <section
            key={section.title}
            className="grid gap-4 border-t border-line py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16"
          >
            <h2 className="font-display text-subheading text-olive-900">{section.title}</h2>
            <div className="max-w-[65ch] space-y-4 leading-7">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
        <p className="border-t border-line pt-6 text-sm">{policiesContent.updatedAt}</p>
      </div>
    </>
  );
}
