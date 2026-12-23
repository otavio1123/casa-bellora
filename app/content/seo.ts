export interface PageMetadata {
  path: string | null;
  title: string;
  description: string;
  indexable: boolean;
}

export const pageMetadata = {
  home: {
    path: "/",
    title: "Casa Bellora — Ristorante Italiano",
    description:
      "Cozinha italiana contemporânea, massas abertas à mão e mesa sem pressa. Site de portfólio de um restaurante fictício.",
    indexable: true,
  },
  history: {
    path: "/historia",
    title: "Nossa história — Casa Bellora",
    description: "Conheça a casa italiana construída ao redor do tempo, da matéria e da mesa.",
    indexable: true,
  },
  menu: {
    path: "/cardapio",
    title: "Cardápio — Casa Bellora",
    description:
      "Antipasti, massas, pratos principais, dolci e bebidas. Explore por categoria, busca e ingredientes.",
    indexable: true,
  },
  gallery: {
    path: "/galeria",
    title: "Galeria — Casa Bellora",
    description: "Um ensaio visual sobre ambiente, preparo e gastronomia italiana contemporânea.",
    indexable: true,
  },
  reservation: {
    path: "/reservas",
    title: "Reservas — Casa Bellora",
    description:
      "Escolha data, horário e número de pessoas. Demonstração de portfólio, sem reserva real.",
    indexable: false,
  },
  contact: {
    path: "/contato",
    title: "Contato — Casa Bellora",
    description: "Conheça o projeto Casa Bellora e fale com quem desenvolveu o site.",
    indexable: false,
  },
  policies: {
    path: "/politicas",
    title: "Privacidade e termos — Casa Bellora",
    description: "Como o site da Casa Bellora trata privacidade, reservas e uso do conteúdo.",
    indexable: false,
  },
  notFound: {
    path: null,
    title: "Página não encontrada — Casa Bellora",
    description: "A página procurada não existe no site da Casa Bellora.",
    indexable: false,
  },
} as const satisfies Record<string, PageMetadata>;

export type PageId = keyof typeof pageMetadata;

export const socialImage = {
  path: "/social.jpg",
  width: 1200,
  height: 630,
  alt: "Casa Bellora, Ristorante Italiano. Salão em verde oliva e madeira escura, com mesas postas.",
} as const;

export function parseSiteUrl(value: string | undefined): string | null {
  if (!value?.trim()) {
    return null;
  }

  const url = new URL(value.trim());
  if (url.protocol !== "https:") {
    throw new Error("VITE_SITE_URL precisa começar com https://");
  }
  return url.origin;
}

export function getRobots({ path, indexable }: PageMetadata, siteUrl: string | null): string {
  if (!siteUrl || path === null) {
    return "noindex, nofollow";
  }
  return indexable ? "index, follow" : "noindex, follow";
}

export function getIndexablePaths(): string[] {
  return Object.values(pageMetadata).flatMap(({ path, indexable }) => (indexable ? [path] : []));
}
