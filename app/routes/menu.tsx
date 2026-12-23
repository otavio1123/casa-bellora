import { useState } from "react";

import { Notice } from "../components/notice";
import { PageIntro } from "../components/page-intro";
import { RouteMetadata } from "../components/route-metadata";
import { type MenuItem, menuCategories, menuItems } from "../content/menu";
import { menuContent } from "../content/pages";
import { DishDialog } from "../features/menu/dish-dialog";
import { emptyFilters, filterMenu } from "../features/menu/filters";
import { MenuCategories } from "../features/menu/menu-categories";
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
      <RouteMetadata page="menu" />
      <PageIntro
        eyebrow={menuContent.eyebrow}
        title={menuContent.title}
        description={menuContent.introduction}
      />

      <div className="container-page pt-8 pb-section lg:pt-12">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between xl:gap-12">
          <MenuCategories
            selected={filters.category}
            onSelect={(category) => updateFilters({ category })}
          />
          <MenuSearch
            query={filters.query}
            onSearch={(query) => updateFilters({ query }, { replace: true })}
          />
        </div>

        <div className={filters.query ? "mt-6 flex flex-wrap items-center gap-x-6" : "sr-only"}>
          <p role="status">{results.length === 1 ? "1 opção" : `${results.length} opções`}</p>
          {filters.query ? (
            <button type="button" className="text-link" onClick={() => updateFilters(emptyFilters)}>
              Ver cardápio completo
            </button>
          ) : null}
        </div>

        <div className="mt-8">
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
