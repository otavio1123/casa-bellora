import { Link } from "react-router";

import { PageIntro } from "../components/page-intro";
import { Photo } from "../components/photo";
import { RouteMetadata } from "../components/route-metadata";
import { menuItems } from "../content/menu";
import { galleryContent } from "../content/pages";

interface GalleryGroupProps {
  id: string;
  title: string;
  text: string;
  children: React.ReactNode;
}

function GalleryGroup({ id, title, text, children }: GalleryGroupProps) {
  return (
    <section aria-labelledby={id} className="container-page pt-section">
      <div className="reveal">
        <h2 id={id} className="section-title">
          {title}
        </h2>
        <p className="mt-4 max-w-[52ch] text-lg leading-8">{text}</p>
      </div>
      <div className="mt-10">{children}</div>
    </section>
  );
}

export default function GalleryRoute() {
  const { house, gesture, dish } = galleryContent;

  return (
    <>
      <RouteMetadata page="gallery" />
      <PageIntro
        eyebrow={galleryContent.eyebrow}
        title={galleryContent.title}
        description={galleryContent.introduction}
      />
      <Photo
        id="F-03"
        className="aspect-[3/2] w-full object-[center_58%] lg:aspect-[21/9]"
        sizes="100vw"
        priority
      />

      <GalleryGroup id="casa" {...house}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr] lg:grid-rows-2">
          <div className="zoomable reveal aspect-[3/2] sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:aspect-auto">
            <Photo
              id="F-17"
              className="absolute inset-0 size-full"
              sizes="(min-width: 1024px) 60vw, 100vw"
            />
          </div>
          <div className="zoomable reveal">
            <Photo
              id="F-16"
              className="aspect-[4/3] w-full"
              sizes="(min-width: 1024px) 30vw, 50vw"
            />
          </div>
          <div className="zoomable reveal">
            <Photo
              id="F-04"
              className="aspect-[4/3] w-full"
              sizes="(min-width: 1024px) 30vw, 50vw"
            />
          </div>
        </div>
      </GalleryGroup>

      <GalleryGroup id="gesto" {...gesture}>
        <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
          <div className="zoomable reveal aspect-video sm:aspect-auto">
            <Photo
              id="F-18"
              className="absolute inset-0 size-full"
              sizes="(min-width: 640px) 66vw, 100vw"
            />
          </div>
          <div className="zoomable reveal">
            <Photo
              id="F-02"
              className="aspect-[4/5] w-full"
              sizes="(min-width: 640px) 34vw, 100vw"
            />
          </div>
        </div>
      </GalleryGroup>

      <GalleryGroup id="prato" {...dish}>
        <ul className="grid grid-cols-1 gap-x-4 gap-y-8 min-[26rem]:grid-cols-2 lg:grid-cols-4">
          {menuItems.map(({ id, name, photoId }) =>
            photoId ? (
              <li key={id} className="reveal">
                <figure>
                  <div className="zoomable">
                    <Photo
                      id={photoId}
                      className="aspect-[4/5] w-full"
                      sizes="(min-width: 1024px) 25vw, (min-width: 26rem) 50vw, 100vw"
                    />
                  </div>
                  <figcaption className="mt-3 leading-6">{name}</figcaption>
                </figure>
              </li>
            ) : null,
          )}
        </ul>
      </GalleryGroup>

      <div className="container-page py-section">
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link className="button-primary" to="/cardapio">
            Explorar o cardápio
          </Link>
          <Link className="text-link" to="/historia">
            Conhecer a história
          </Link>
        </div>
      </div>
    </>
  );
}
