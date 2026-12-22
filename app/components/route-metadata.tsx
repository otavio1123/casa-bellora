interface RouteMetadataProps {
  title: string;
  description: string;
  robots?: string;
}

export function RouteMetadata({
  title,
  description,
  robots = "noindex, nofollow",
}: RouteMetadataProps) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  );
}
