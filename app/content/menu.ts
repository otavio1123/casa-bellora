import type { PhotoId } from "./photos";

export const menuCategories = [
  { id: "entradas", label: "Entradas" },
  { id: "massas", label: "Massas e risotos" },
  { id: "principais", label: "Principais" },
  { id: "acompanhamentos", label: "Acompanhamentos" },
  { id: "sobremesas", label: "Sobremesas" },
  { id: "bebidas", label: "Bebidas" },
] as const;

export type MenuCategory = (typeof menuCategories)[number]["id"];

export const menuTags = [
  { id: "sem-carne", label: "Sem carne ou peixe" },
  { id: "sem-origem-animal", label: "Sem ingredientes animais" },
] as const;

export type MenuTag = (typeof menuTags)[number]["id"];

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: MenuCategory;
  priceInCents: number;
  ingredients: readonly string[];
  tags?: readonly MenuTag[];
  photoId?: PhotoId;
}

export const menuItems: readonly MenuItem[] = [
  {
    id: "focaccia-bellora",
    tags: ["sem-carne", "sem-origem-animal"],
    name: "Focaccia Bellora",
    description: "Assada até dourar, com miolo leve e bordas crocantes.",
    category: "entradas",
    priceInCents: 2800,
    ingredients: [
      "farinha de trigo",
      "fermentação natural",
      "alecrim",
      "azeite extravirgem",
      "sal marinho",
    ],
    photoId: "F-08",
  },
  {
    id: "burrata-uvas-pistache",
    tags: ["sem-carne"],
    name: "Burrata, uvas assadas e pistache",
    description: "Cremosa, fresca e levemente adocicada, com contraste de ervas e castanhas.",
    category: "entradas",
    priceInCents: 5400,
    ingredients: ["burrata", "uvas roxas", "pistache", "manjericão", "azeite extravirgem"],
    photoId: "F-09",
  },
  {
    id: "crudo-atum-laranja",
    name: "Crudo de atum e laranja",
    description: "Fatias delicadas com acidez cítrica e notas de erva-doce.",
    category: "entradas",
    priceInCents: 5800,
    ingredients: ["atum", "laranja", "funcho", "alcaparras", "azeite extravirgem"],
  },
  {
    id: "polenta-cogumelos",
    tags: ["sem-carne"],
    name: "Polenta crocante e cogumelos",
    description: "Crosta dourada, cogumelos salteados e fonduta suave.",
    category: "entradas",
    priceInCents: 4600,
    ingredients: ["polenta", "cogumelos", "queijo tipo fontina", "tomilho", "manteiga"],
  },
  {
    id: "abobora-radicchio",
    tags: ["sem-carne", "sem-origem-animal"],
    name: "Abóbora assada e radicchio",
    description: "Doçura tostada, folhas amargas e redução balsâmica.",
    category: "entradas",
    priceInCents: 4200,
    ingredients: ["abóbora", "radicchio", "vinagre balsâmico", "sementes de abóbora", "sálvia"],
  },
  {
    id: "tagliatelle-ragu-bianco",
    name: "Tagliatelle al ragù bianco",
    description: "Fitas de massa com ragu claro, ervas e parmesão.",
    category: "massas",
    priceInCents: 7800,
    ingredients: ["tagliatelle", "carne bovina e suína", "vinho branco", "ervas", "parmesão"],
    photoId: "F-10",
  },
  {
    id: "agnolotti-zucca",
    tags: ["sem-carne"],
    name: "Agnolotti di zucca",
    description: "Massa recheada de abóbora, finalizada com manteiga de sálvia.",
    category: "massas",
    priceInCents: 7200,
    ingredients: ["massa fresca", "abóbora", "ricota", "sálvia", "avelãs"],
    photoId: "F-11",
  },
  {
    id: "spaghetti-limone",
    tags: ["sem-carne"],
    name: "Spaghetti al limone",
    description: "Cremoso e luminoso, com limão, pimenta e queijo curado.",
    category: "massas",
    priceInCents: 6800,
    ingredients: ["spaghetti", "limão-siciliano", "parmesão", "manteiga", "pimenta-do-reino"],
  },
  {
    id: "pappardelle-funghi",
    tags: ["sem-carne"],
    name: "Pappardelle ai funghi",
    description: "Massa larga com cogumelos tostados e perfume de tomilho.",
    category: "massas",
    priceInCents: 7600,
    ingredients: ["pappardelle", "cogumelos", "alho", "tomilho", "vinho branco"],
  },
  {
    id: "risotto-zafferano",
    tags: ["sem-carne"],
    name: "Risotto allo zafferano",
    description: "Arroz cremoso com açafrão, caldo de legumes e queijo curado.",
    category: "massas",
    priceInCents: 7400,
    ingredients: ["arroz arbóreo", "açafrão", "caldo de legumes", "parmesão", "manteiga"],
  },
  {
    id: "gnocchi-pomodoro",
    tags: ["sem-carne"],
    name: "Gnocchi, pomodoro e stracciatella",
    description: "Nhoques macios, tomate assado e queijo fresco cremoso.",
    category: "massas",
    priceInCents: 7000,
    ingredients: ["batata", "farinha de trigo", "tomate", "stracciatella", "manjericão"],
  },
  {
    id: "robalo-funcho",
    name: "Robalo, funcho e limão",
    description: "Peixe dourado com erva-doce assada e molho cítrico.",
    category: "principais",
    priceInCents: 11200,
    ingredients: ["robalo", "funcho", "limão-siciliano", "vinho branco", "ervas"],
    photoId: "F-12",
  },
  {
    id: "frango-polenta",
    name: "Frango dourado e polenta cremosa",
    description: "Pele crocante, polenta macia e molho reduzido de ervas.",
    category: "principais",
    priceInCents: 9200,
    ingredients: ["frango", "polenta", "caldo", "alecrim", "manteiga"],
  },
  {
    id: "costela-vinho-tinto",
    name: "Costela ao vinho tinto",
    description: "Cozimento lento, cebolas pequenas e purê sedoso.",
    category: "principais",
    priceInCents: 12800,
    ingredients: ["costela bovina", "vinho tinto", "cebola", "cenoura", "batata"],
  },
  {
    id: "melanzana-brace",
    tags: ["sem-carne", "sem-origem-animal"],
    name: "Melanzana alla brace",
    description: "Berinjela tostada com tomate, ervas e creme de castanhas.",
    category: "principais",
    priceInCents: 7200,
    ingredients: ["berinjela", "tomate", "castanha-de-caju", "manjericão", "azeite extravirgem"],
    photoId: "F-13",
  },
  {
    id: "patate-rosmarino",
    tags: ["sem-carne", "sem-origem-animal"],
    name: "Patate al rosmarino",
    description: "Batatas douradas, alho confitado e alecrim.",
    category: "acompanhamentos",
    priceInCents: 2900,
    ingredients: ["batata", "alho", "alecrim", "azeite extravirgem", "sal marinho"],
  },
  {
    id: "broccolini-gremolata",
    tags: ["sem-carne", "sem-origem-animal"],
    name: "Broccolini e gremolata",
    description: "Folhas tostadas com salsa, limão e migalhas crocantes.",
    category: "acompanhamentos",
    priceInCents: 3200,
    ingredients: ["broccolini", "salsa", "limão", "pão", "alho"],
  },
  {
    id: "insalata-casa",
    tags: ["sem-carne", "sem-origem-animal"],
    name: "Insalata della casa",
    description: "Folhas frescas, pera, nozes e vinagrete de mostarda.",
    category: "acompanhamentos",
    priceInCents: 2800,
    ingredients: ["folhas", "pera", "nozes", "mostarda", "vinagre de vinho"],
  },
  {
    id: "tiramisu-bellora",
    tags: ["sem-carne"],
    name: "Tiramisù Bellora",
    description: "Camadas leves de café, mascarpone e cacau.",
    category: "sobremesas",
    priceInCents: 3800,
    ingredients: ["biscoito", "café", "mascarpone", "ovos", "cacau"],
    photoId: "F-14",
  },
  {
    id: "panna-cotta-pera",
    name: "Panna cotta, pera e mel",
    description: "Creme delicado com pera cozida e mel aromático.",
    category: "sobremesas",
    priceInCents: 3600,
    ingredients: ["creme de leite", "baunilha", "pera", "mel", "limão"],
  },
  {
    id: "torta-caprese",
    tags: ["sem-carne"],
    name: "Torta caprese",
    description: "Chocolate intenso, amêndoas e creme fresco.",
    category: "sobremesas",
    priceInCents: 4000,
    ingredients: ["chocolate", "amêndoas", "ovos", "manteiga", "creme de leite"],
  },
  {
    id: "limonata-bellora",
    tags: ["sem-carne", "sem-origem-animal"],
    name: "Limonata Bellora",
    description: "Cítrica, pouco doce e perfumada com manjericão.",
    category: "bebidas",
    priceInCents: 1800,
    ingredients: ["limão-siciliano", "água com gás", "manjericão", "xarope simples"],
  },
  {
    id: "spritz-bergamotto",
    tags: ["sem-carne"],
    name: "Spritz al bergamotto",
    description: "Aperitivo borbulhante com amargor cítrico.",
    category: "bebidas",
    priceInCents: 3200,
    ingredients: ["aperitivo italiano", "espumante", "bergamota", "água com gás"],
    photoId: "F-15",
  },
  {
    id: "caffe-shakerato",
    tags: ["sem-carne", "sem-origem-animal"],
    name: "Caffè shakerato",
    description: "Espresso gelado, aerado e servido sem pressa.",
    category: "bebidas",
    priceInCents: 1600,
    ingredients: ["café espresso", "gelo", "xarope simples opcional"],
  },
];

function pickItems(ids: readonly string[]) {
  return ids.flatMap((id) => menuItems.filter((item) => item.id === id));
}

export const featuredItems = pickItems([
  "tagliatelle-ragu-bianco",
  "burrata-uvas-pistache",
  "tiramisu-bellora",
]);

export const previewItems = pickItems([
  "focaccia-bellora",
  "crudo-atum-laranja",
  "spaghetti-limone",
  "risotto-zafferano",
  "robalo-funcho",
  "melanzana-brace",
  "torta-caprese",
  "spritz-bergamotto",
]);
