export const photos = {
  "F-01": { kind: "place", alt: "Mesa posta com linho claro e taças sob luz quente." },
  "F-02": { kind: "place", alt: "Mãos abrem uma faixa de massa fresca sobre a bancada." },
  "F-03": { kind: "place", alt: "Sala com paredes verde oliva, madeira escura e luz baixa." },
  "F-04": { kind: "place", alt: "Linho, talheres, cerâmica e um ramo de oliveira." },
  "F-05": { kind: "place", alt: "Bancada de preparo com massa, rolo e ingredientes." },
  "F-06": { kind: "place", alt: "Tomates, ervas, farinha e limão vistos de cima." },
  "F-07": { kind: "place", alt: "Um prato é servido à mesa." },
  "F-08": { kind: "dish", alt: "Focaccia dourada com alecrim." },
  "F-09": { kind: "dish", alt: "Burrata com uvas assadas e pistache." },
  "F-10": { kind: "dish", alt: "Tagliatelle com ragù claro e parmesão ralado." },
  "F-11": { kind: "dish", alt: "Agnolotti com manteiga de sálvia e avelãs." },
  "F-12": { kind: "dish", alt: "Filé de robalo dourado com funcho." },
  "F-13": { kind: "dish", alt: "Berinjela tostada com tomate e creme de castanhas." },
  "F-14": { kind: "dish", alt: "Porção de tiramisù com cacau peneirado." },
  "F-15": { kind: "dish", alt: "Taça de spritz com reflexos dourados." },
  "F-16": { kind: "place", alt: "Arco interno em pedra clara iluminado por luz lateral." },
  "F-17": { kind: "place", alt: "Mesa para quatro ao lado de uma janela." },
  "F-18": { kind: "place", alt: "Chama sob uma frigideira na cozinha." },
  "F-20": { kind: "dish", alt: "" },
} as const satisfies Record<string, { kind: "place" | "dish"; alt: string }>;

export type PhotoId = keyof typeof photos;
