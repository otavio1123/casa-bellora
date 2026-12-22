import { useState } from "react";

import { Notice } from "../components/notice";
import { PageIntro } from "../components/page-intro";
import { RouteMetadata } from "../components/route-metadata";
import { type MenuItem, menuCategories, menuItems } from "../content/menu";
import { menuContent } from "../content/pages";
import { DishDialog } from "../features/menu/dish-dialog";
import { emptyFilters, filterMenu, hasActiveFilters } from "../features/menu/filters";
import { MenuOptions } from "../features/menu/menu-options";
import { MenuSearch } from "../features/menu/menu-search";
import { MenuSection } from "../features/menu/menu-section";
import { useMenuFilters } from "../features/menu/use-menu-filters";

export default function MenuRoute() {
  const { filters, updateFilters } = useMenuFilters();
  const [openItem, setOpenItem] = useState<MenuItem | null>(null);

  const results = filterMenu(menuItems, filters);
  const sections = menuCategories
    .map((category) => ({
      ...category,
      items: results.filter((item) => item.category === category.id),
    }))
    .filter(({ items }) => items.length > 0);

  return (
    <>
      <RouteMetadata
        title="Cardápio demonstrativo — Casa Bellora"
        description="Explore 24 pratos e bebidas fictícios por categoria, busca e ingredientes, com preços demonstrativos em BRL."
      />
      <PageIntro
        eyebrow={menuContent.eyebrow}
        title={menuContent.title}
        description={menuContent.introduction}
      >
        <Notice className="mt-8">{menuContent.notice}</Notice>
      </PageIntro>

      <div className="container-page pb-section">
        <div className="space-y-7">
          <MenuSearch
            query={filters.query}
            onSearch={(query) => updateFilters({ query }, { replace: true })}
          />
          <MenuOptions filters={filters} onChange={updateFilters} />
        </div>

        <div className="mt-8 flex min-h-11 flex-wrap items-center gap-x-6">
          <p role="status">
            {results.length === 1 ? "1 resultado" : `${results.length} resultados`}
          </p>
          {hasActiveFilters(filters) ? (
            <button type="button" className="text-link" onClick={() => updateFilters(emptyFilters)}>
              Limpar filtros
            </button>
          ) : null}
        </div>

        <div className="mt-4">
          {sections.map(({ id, label, items }) => (
            <MenuSection key={id} id={id} label={label} items={items} onOpen={setOpenItem} />
          ))}
        </div>

        {sections.length === 0 ? (
          <div className="border-t border-line py-16">
            <h2 className="section-title">{menuContent.empty.title}</h2>
            <p className="mt-4 text-lg">{menuContent.empty.text}</p>
          </div>
        ) : null}

        <Notice className="mt-4">{menuContent.allergens}</Notice>
      </div>

      {openItem ? <DishDialog item={openItem} onClose={() => setOpenItem(null)} /> : null}
    </>
  );
}
