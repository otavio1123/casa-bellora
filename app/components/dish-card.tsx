import type { MenuItem } from "../content/menu";
import { formatPrice } from "../lib/format";
import { Photo } from "./photo";

interface DishCardProps {
  item: MenuItem;
  size: "large" | "small";
}

const layouts = {
  large: {
    card: "flex h-full flex-col",
    photo: "aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:min-h-[30rem] lg:flex-1",
    text: "mt-5",
  },
  small: {
    card: "grid grid-cols-[2fr_3fr] items-center gap-5 lg:block",
    photo: "aspect-square sm:aspect-[4/3]",
    text: "lg:mt-5",
  },
} as const;

export function DishCard({ item, size }: DishCardProps) {
  const layout = layouts[size];

  return (
    <article className={layout.card}>
      {item.photoId ? (
        <div className={`zoomable ${layout.photo}`}>
          <Photo
            id={item.photoId}
            className="absolute inset-0 size-full"
            sizes={
              size === "large"
                ? "(min-width: 1024px) 55vw, 100vw"
                : "(min-width: 1024px) 35vw, 40vw"
            }
          />
        </div>
      ) : null}
      <div className={layout.text}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-display text-subheading text-olive-900">{item.name}</h3>
          <p className="font-medium whitespace-nowrap">{formatPrice(item.priceInCents)}</p>
        </div>
        <p className="mt-2 max-w-[45ch] leading-7">{item.description}</p>
      </div>
    </article>
  );
}
