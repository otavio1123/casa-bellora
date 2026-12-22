import { Check } from "lucide-react";

import { menuCategories, menuTags } from "../../content/menu";
import type { MenuFilters } from "./filters";

interface MenuOptionsProps {
  filters: MenuFilters;
  onChange: (changes: Partial<MenuFilters>) => void;
}

export function MenuOptions({ filters, onChange }: MenuOptionsProps) {
  const categories = [{ id: null, label: "Todos" }, ...menuCategories];

  return (
    <div className="flex flex-wrap gap-x-12 gap-y-6">
      <fieldset>
        <legend className="font-medium">Categorias</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {categories.map(({ id, label }) => (
            <button
              key={label}
              type="button"
              className="chip"
              aria-pressed={filters.category === id}
              onClick={() => onChange({ category: id })}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="font-medium">Ingredientes</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {menuTags.map(({ id, label }) => {
            const selected = filters.tags.includes(id);
            return (
              <button
                key={id}
                type="button"
                className="chip"
                aria-pressed={selected}
                onClick={() =>
                  onChange({
                    tags: selected
                      ? filters.tags.filter((tag) => tag !== id)
                      : [...filters.tags, id],
                  })
                }
              >
                {selected ? <Check aria-hidden="true" className="size-4" /> : null}
                {label}
              </button>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
