import type { MenuItem } from "../content/menu";
import { formatPrice } from "../lib/format";

export function MenuPreview({ items }: { items: readonly MenuItem[] }) {
  return (
    <ul className="mt-10 grid gap-x-16 gap-y-5 lg:grid-cols-2">
      {items.map((item) => (
        <li key={item.id} className="reveal flex items-baseline gap-3">
          <span className="font-display text-subheading text-olive-900">{item.name}</span>{" "}
          <span aria-hidden="true" className="menu-leader" />
          <span className="font-medium whitespace-nowrap">{formatPrice(item.priceInCents)}</span>
        </li>
      ))}
    </ul>
  );
}
