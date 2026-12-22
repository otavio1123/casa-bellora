import type { MenuItem } from "../content/menu";
import { formatPrice } from "../lib/format";
import { Photo } from "./photo";

export function DishCard({ item }: { item: MenuItem }) {
  return (
    <article>
      {item.photoId ? <Photo id={item.photoId} className="aspect-[4/5] w-full" /> : null}
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-subheading text-olive-900">{item.name}</h3>
        <p className="shrink-0 font-medium whitespace-nowrap">{formatPrice(item.priceInCents)}</p>
      </div>
      <p className="mt-2 max-w-[45ch] leading-7">{item.description}</p>
    </article>
  );
}
