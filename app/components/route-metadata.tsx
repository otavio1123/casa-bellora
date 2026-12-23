import { getRobots, type PageId, pageMetadata, parseSiteUrl, socialImage } from "../content/seo";
import { siteContent } from "../content/site";
import { createStructuredData } from "../content/structured-data";

interface RouteMetadataProps {
  page: PageId;
  siteUrl?: string | null;
}

const configuredSiteUrl = parseSiteUrl(import.meta.env.VITE_SITE_URL);

export function RouteMetadata({ page, siteUrl = configuredSiteUrl }: RouteMetadataProps) {
  const metadata = pageMetadata[page];
  const { path, title, description } = metadata;
  const canonical = siteUrl && path ? new URL(path, siteUrl).href : null;

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={getRobots(metadata, siteUrl)} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content={siteContent.name} />
      <meta name="twitter:card" content="summary_large_image" />
      {canonical && siteUrl ? (
        <>
          <link rel="canonical" href={canonical} />
          <meta property="og:url" content={canonical} />
          <meta property="og:image" content={new URL(socialImage.path, siteUrl).href} />
          <meta property="og:image:width" content={String(socialImage.width)} />
          <meta property="og:image:height" content={String(socialImage.height)} />
          <meta property="og:image:alt" content={socialImage.alt} />
        </>
      ) : null}
      {page === "home" ? (
        <script type="application/ld+json">{JSON.stringify(createStructuredData(siteUrl))}</script>
      ) : null}
    </>
  );
}
