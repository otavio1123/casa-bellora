import { type PhotoId, photos } from "../content/photos";

const files = import.meta.glob<string>("../assets/photos/F-*.{avif,webp,jpg,jpeg,png}", {
  eager: true,
  query: "?url",
  import: "default",
});

const sources = new Map(
  Object.entries(files).map(([path, url]) => [path.replace(/^.*\/(F-\d+)\.\w+$/, "$1"), url]),
);

interface PhotoProps {
  id: PhotoId;
  /** Proporção e posicionamento; a proporção reserva o espaço antes do carregamento. */
  className: string;
  /** Somente para a imagem principal do primeiro viewport. */
  priority?: boolean;
}

export function Photo({ id, className, priority = false }: PhotoProps) {
  const { alt, kind } = photos[id];
  const source = sources.get(id);

  if (source) {
    return (
      <img
        src={source}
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
