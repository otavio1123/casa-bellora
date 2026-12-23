interface PhotoMetadata {
  kind: "place" | "dish";
  alt: string;
  width: number;
  height: number;
}

export const photos = {
  "F-01": {
    kind: "place",
    alt: "Mesa redonda posta para quatro pessoas no salão sob luz quente.",
    width: 1122,
    height: 1402,
  },
  "F-02": {
    kind: "place",
    alt: "Duas mãos abrem uma faixa de massa fresca sobre a bancada de pedra.",
    width: 1122,
    height: 1402,
  },
  "F-03": {
    kind: "place",
    alt: "Salão em verde oliva e madeira escura, com um arco central sob luz quente.",
    width: 1536,
    height: 1024,
  },
  "F-04": {
    kind: "place",
    alt: "Prato de cerâmica entre linho, talheres de latão e um ramo de oliveira.",
    width: 1254,
    height: 1254,
  },
  "F-05": {
    kind: "place",
    alt: "Massa fresca, rolo, farinha, ovos e limão sobre uma bancada de pedra.",
    width: 1672,
    height: 941,
  },
  "F-06": {
    kind: "place",
    alt: "Tomates, ervas, farinha, limão e azeite vistos de cima.",
    width: 1448,
    height: 1086,
  },
  "F-07": {
    kind: "place",
    alt: "Uma mão apoia um prato de cerâmica sobre a mesa posta.",
    width: 1122,
    height: 1402,
  },
  "F-08": {
    kind: "dish",
    alt: "Pedaços de focaccia dourada com alecrim e sal marinho.",
    width: 1122,
    height: 1402,
  },
  "F-09": {
    kind: "dish",
    alt: "Burrata com uvas assadas, pistache e folhas de manjericão.",
    width: 1122,
    height: 1402,
  },
  "F-10": {
    kind: "dish",
    alt: "Tagliatelle com ragù claro, ervas e parmesão ralado.",
    width: 1122,
    height: 1402,
  },
  "F-11": {
    kind: "dish",
    alt: "Agnolotti com manteiga de sálvia, folhas tostadas e avelãs.",
    width: 1122,
    height: 1402,
  },
  "F-12": {
    kind: "dish",
    alt: "Filé de robalo dourado com funcho assado, limão e molho cítrico.",
    width: 1122,
    height: 1402,
  },
  "F-13": {
    kind: "dish",
    alt: "Berinjela tostada com tomate, manjericão e creme de castanhas.",
    width: 1122,
    height: 1402,
  },
  "F-14": {
    kind: "dish",
    alt: "Fatia de tiramisù em camadas, coberta com cacau peneirado.",
    width: 1122,
    height: 1402,
  },
  "F-15": {
    kind: "dish",
    alt: "Taça de spritz de bergamota com gelo e casca cítrica.",
    width: 1122,
    height: 1402,
  },
  "F-16": {
    kind: "place",
    alt: "Arco interno liga dois salões em verde oliva e madeira escura.",
    width: 1536,
    height: 1024,
  },
  "F-17": {
    kind: "place",
    alt: "Mesa retangular posta para quatro pessoas ao lado de uma janela.",
    width: 1536,
    height: 1024,
  },
  "F-18": {
    kind: "place",
    alt: "Frigideira com cogumelos sobre uma chama azul na cozinha.",
    width: 1672,
    height: 941,
  },
  "F-20": { kind: "dish", alt: "", width: 1254, height: 1254 },
} as const satisfies Record<string, PhotoMetadata>;

export type PhotoId = keyof typeof photos;
