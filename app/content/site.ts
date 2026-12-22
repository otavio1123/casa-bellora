export interface NavigationItem {
  href: string;
  label: string;
}

export const siteContent = {
  name: "Casa Bellora",
  descriptor: "Ristorante Italiano",
  slogan: "Onde o tempo encontra a mesa.",
  disclosure:
    "Projeto conceitual de um restaurante fictício. Nenhuma reserva ou atendimento é realizado.",
} as const;

export const navigationItems = [
  { href: "/", label: "Início" },
  { href: "/historia", label: "História" },
  { href: "/cardapio", label: "Cardápio" },
  { href: "/galeria", label: "Galeria" },
  { href: "/contato", label: "Contato" },
] as const satisfies readonly NavigationItem[];

export const footerItems = [
  ...navigationItems,
  { href: "/reservas", label: "Simular reserva" },
  { href: "/politicas", label: "Privacidade e termos" },
] as const satisfies readonly NavigationItem[];
