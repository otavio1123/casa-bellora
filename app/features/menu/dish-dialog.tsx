import { X } from "lucide-react";
import { useEffect, useRef } from "react";

import { Notice } from "../../components/notice";
import { Photo } from "../../components/photo";
import { type MenuItem, menuTags } from "../../content/menu";
import { menuContent } from "../../content/pages";
import { formatPrice } from "../../lib/format";

interface DishDialogProps {
  item: MenuItem;
  onClose: () => void;
}

export function DishDialog({ item, onClose }: DishDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const trigger = document.activeElement;
    dialog?.showModal();

    return () => {
      dialog?.close();
      if (trigger instanceof HTMLElement) trigger.focus();
    };
  }, []);

  const tags = menuTags.filter(({ id }) => item.tags?.includes(id));

  return (
    <dialog
      ref={dialogRef}
      className="dish-dialog"
      aria-labelledby="prato-nome"
      aria-describedby="prato-descricao"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={item.photoId ? "grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]" : ""}>
        {item.photoId ? (
          <div className="relative aspect-[3/2] md:aspect-auto">
            <Photo
              id={item.photoId}
              className="absolute inset-0 size-full"
              sizes="(min-width: 768px) 45vw, 100vw"
            />
          </div>
        ) : null}
        <div className="p-6 sm:p-10">
          <div className="flex items-start justify-between gap-4">
            <h2 id="prato-nome" className="font-display text-heading text-olive-900">
              {item.name}
            </h2>
            <button
              type="button"
              className="icon-button -mt-1 shrink-0"
              aria-label="Fechar detalhes"
              onClick={onClose}
            >
              <X aria-hidden="true" />
            </button>
          </div>
          <p className="mt-2 text-lg font-medium">{formatPrice(item.priceInCents)}</p>
          <p id="prato-descricao" className="mt-5 leading-7">
            {item.description}
          </p>
          <h3 className="mt-7 font-medium">Ingredientes</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 leading-7 marker:text-gold-500">
            {item.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
          {tags.length > 0 ? (
            <p className="mt-5 text-sm">{tags.map(({ label }) => label).join(" · ")}</p>
          ) : null}
          <Notice className="mt-7 text-sm">{menuContent.allergens}</Notice>
        </div>
      </div>
    </dialog>
  );
}
