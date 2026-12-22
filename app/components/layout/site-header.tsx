import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router";

import { navigationItems, siteContent } from "../../content/site";

function navLinkClassName({ isActive }: { isActive: boolean }) {
  return isActive ? "navigation-link navigation-link-active" : "navigation-link";
}

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      triggerRef.current?.focus();
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  function closeMenu({ restoreFocus = false } = {}) {
    setIsOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  }

  return (
    <header className="site-header">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <Link className="brand" to="/" aria-label="Casa Bellora — início">
          <span className="font-display text-2xl font-semibold">{siteContent.name}</span>
          <span className="text-xs tracking-[0.18em] uppercase">{siteContent.descriptor}</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegação principal">
          {navigationItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === "/"}
              className={navLinkClassName}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link className="button-primary hidden lg:inline-flex" to="/reservas">
          Simular reserva
        </Link>

        <button
          ref={triggerRef}
          className="icon-button lg:hidden"
          type="button"
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {isOpen ? (
        <nav
          ref={panelRef}
          id="mobile-navigation"
          className="mobile-navigation lg:hidden"
          aria-label="Navegação mobile"
        >
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6">
            {navigationItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === "/"}
                className={navLinkClassName}
                onClick={() => closeMenu()}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              className="button-primary mt-4 justify-center"
              to="/reservas"
              onClick={() => closeMenu()}
            >
              Simular reserva
            </NavLink>
            <button
              className="button-secondary mt-3"
              type="button"
              onClick={() => closeMenu({ restoreFocus: true })}
            >
              Fechar menu
            </button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
