import { type MenuCategory, menuCategories } from "../../content/menu";

interface MenuCategoriesProps {
  selected: MenuCategory | null;
  onSelect: (category: MenuCategory | null) => void;
}

export function MenuCategories({ selected, onSelect }: MenuCategoriesProps) {
  const categories = [{ id: null, label: "Todos" }, ...menuCategories];

  return (
    <div role="group" aria-label="Categorias" className="menu-tabs">
      {categories.map(({ id, label }) => (
        <button
          key={label}
          type="button"
          className="menu-tab"
          aria-pressed={selected === id}
          onClick={() => onSelect(id)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
