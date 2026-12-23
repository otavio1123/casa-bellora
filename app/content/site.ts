export interface NavigationItem {
  href: string;
  label: string;
}

export const siteContent = {
  name: "Casa Bellora",
  descriptor: "Ristorante Italiano",
  slogan: "Onde o tempo encontra a mesa.",
  disclosure: "Projeto de portfólio. O restaurante é fictício.",
  themeColor: "#f4efe5",
} as const;

export const author = {
  name: "Otávio Ribeiro",
  linkedin: "https://www.linkedin.com/in/otavio-ramos-dev",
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
  { href: "/reservas", label: "Reservar mesa" },
  { href: "/politicas", label: "Privacidade e termos" },
] as const satisfies readonly NavigationItem[];
