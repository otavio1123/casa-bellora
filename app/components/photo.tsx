import { type PhotoId, photos } from "../content/photos";

const files = import.meta.glob<string>("../assets/photos/F-*-*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

interface PhotoVariant {
  url: string;
  width: number;
}

function isPhotoId(value: string): value is PhotoId {
  return value in photos;
}

const sources = new Map<PhotoId, PhotoVariant[]>();

for (const [path, url] of Object.entries(files)) {
  const match = path.match(/\/(F-\d+)-(\d+)\.webp$/);
  if (!match) continue;

  const [, id, width] = match;
  if (!id || !width || !isPhotoId(id)) continue;

  const variants = sources.get(id) ?? [];
  variants.push({ url, width: Number(width) });
  sources.set(id, variants);
}

for (const variants of sources.values()) {
  variants.sort((first, second) => first.width - second.width);
}

interface PhotoProps {
  id: PhotoId;
  className: string;
  sizes: string;
  priority?: boolean;
}

export function Photo({ id, className, sizes, priority = false }: PhotoProps) {
  const { alt, height, kind, width } = photos[id];
  const variants = sources.get(id);
  const fallback = variants?.at(-1);

  if (variants && fallback) {
    return (
      <img
        src={fallback.url}
        srcSet={variants.map((variant) => `${variant.url} ${variant.width}w`).join(", ")}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        className={`photo object-cover ${className}`}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    );
  }

  return (
    <div className={`photo photo-placeholder photo-placeholder-${kind} ${className}`} aria-hidden>
      <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" className="size-2/5 max-w-56">
        {kind === "dish" ? (
          <>
            <circle cx="100" cy="100" r="78" />
            <circle cx="100" cy="100" r="54" />
          </>
        ) : (
          <>
            <path d="M40 180V90a60 60 0 0 1 120 0v90" />
            <path d="M58 180V92a42 42 0 0 1 84 0v88M20 180h160" />
          </>
        )}
      </svg>
      <span className="absolute bottom-3 left-4 text-sm">{id}</span>
    </div>
  );
}
