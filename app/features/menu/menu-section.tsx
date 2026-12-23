import { Photo } from "../../components/photo";
import type { MenuItem } from "../../content/menu";
import { formatPrice } from "../../lib/format";

interface MenuSectionProps {
  id: string;
  label: string;
  items: readonly MenuItem[];
  onOpen: (item: MenuItem) => void;
}

export function MenuSection({ id, label, items, onOpen }: MenuSectionProps) {
  const illustrated = items.find((item) => item.photoId);

  return (
    <section
      aria-labelledby={`categoria-${id}`}
      className="grid gap-8 border-t border-line py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-20 lg:py-16"
    >
      <div>
        <h2 id={`categoria-${id}`} className="section-title">
          {label}
        </h2>
        {illustrated?.photoId ? (
          <figure className="mt-6 hidden sm:block sm:max-w-xs lg:max-w-none">
            <div className="zoomable">
              <Photo
                id={illustrated.photoId}
                className="aspect-[4/5] w-full"
                sizes="(min-width: 1024px) 28vw, 20rem"
              />
            </div>
            <figcaption className="mt-3 text-sm">{illustrated.name}</figcaption>
          </figure>
        ) : null}
      </div>
      <ul className="divide-y divide-line">
        {items.map((item) => (
          <li key={item.id} className="py-6 first:pt-0 last:pb-0">
            <div className="flex items-baseline gap-3">
              <h3 className="font-display text-subheading text-olive-900">{item.name}</h3>
              <span aria-hidden="true" className="menu-leader" />
              <p className="shrink-0 font-medium tabular-nums">{formatPrice(item.priceInCents)}</p>
            </div>
            <p className="mt-2 max-w-[52ch] leading-7">{item.description}</p>
            <button type="button" className="text-link mt-1" onClick={() => onOpen(item)}>
              Ver detalhes <span className="sr-only">de {item.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
