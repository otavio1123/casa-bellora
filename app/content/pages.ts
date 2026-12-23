export const principles = [
  { title: "Tempo", text: "Preparos e encontros não precisam parecer apressados." },
  {
    title: "Matéria",
    text: "Ingredientes, texturas e objetos aparecem com honestidade visual.",
  },
  { title: "Presença", text: "A mesa é um convite à atenção, do primeiro gesto ao último café." },
] as const;

const manifesto =
  "Fogo baixo. Massa aberta à mão. Luz que atravessa a taça. A mesa como lugar de pausa, encontro e presença.";

export const homeContent = {
  title: "Casa Bellora",
  slogan: "Onde o tempo encontra a mesa.",
  introduction:
    "Cozinha italiana contemporânea, massas abertas à mão e preparos de fogo baixo, servidos sem pressa.",
  manifesto,
  featured: {
    title: "Da nossa mesa",
    text: "Três pratos para começar a conhecer a casa.",
  },
  menuPreview: {
    title: "Do primeiro pão ao último gole",
    text: "Uma amostra do que sai da cozinha, do forno ao balcão.",
  },
  history: {
    title: "Uma casa entre o fogo, a matéria e o tempo",
    text: "Queríamos um lugar em que o jantar começa antes do primeiro prato. Está na luz baixa sobre o linho, no som da massa sendo aberta e na conversa que encontra seu próprio ritmo.",
  },
  ambience: { title: "Luz quente, gestos silenciosos, encontros demorados" },
  reservation: {
    title: "Reserve sua mesa",
    text: "Escolha o dia, o horário e quantas pessoas vêm com você.",
  },
} as const;

export const historyContent = {
  eyebrow: "Nossa história",
  title: "Uma casa ao redor da mesa",
  opening:
    "Casa Bellora nasceu de uma pergunta: como seria uma casa italiana desenhada para o tempo presente, mas ainda guiada pelos rituais que fazem uma refeição permanecer na memória?",
  paragraphs: [
    "Queríamos um lugar em que o jantar começa antes do primeiro prato. Está na luz baixa sobre o linho, no som da massa sendo aberta, no perfume das ervas aquecidas e na conversa que encontra seu próprio ritmo. Aqui, tradição não é cenário. É ponto de partida.",
    "A cozinha da Bellora aproxima receitas italianas de ingredientes sazonais e gestos contemporâneos. Massas, vegetais, peixes e preparos lentos dividem o cardápio sem excesso. Cada prato procura preservar o sabor reconhecível de seus ingredientes e acrescentar apenas o necessário.",
    "O ambiente segue a mesma ideia: madeira escura, pedra, latão envelhecido, tecidos naturais e o verde profundo das folhas de oliveira. Nada precisa disputar atenção com a mesa.",
    "Bellora existe para celebrar aquilo que a boa mesa faz melhor: aproximar pessoas e devolver valor ao tempo.",
  ],
  manifesto: `${manifesto} Casa Bellora é a Itália vista com os olhos de agora.`,
  principlesTitle: "O que guia a casa",
} as const;

export const menuContent = {
  eyebrow: "Da cozinha à mesa",
  title: "Cardápio da casa",
  introduction: "Receitas italianas com ingredientes sazonais, massas e preparos de fogo baixo.",
  allergens: "Tem alergia ou restrição alimentar? Converse com a equipe antes de pedir.",
  empty: {
    title: "Nenhum prato combina com estes critérios",
    text: "Limpe os filtros ou tente outra busca.",
  },
} as const;

export const galleryContent = {
  eyebrow: "Atmosfera",
  title: "Entre a cozinha e a mesa",
  introduction: "Um ensaio visual sobre luz, matéria, preparo e encontro.",
  house: {
    title: "A casa",
    text: "Pedra, madeira e verde profundo. O espaço espera em silêncio pela primeira conversa.",
  },
  gesture: {
    title: "O gesto",
    text: "O fogo, a farinha, as mãos. Tudo o que acontece antes de o prato chegar.",
  },
  dish: {
    title: "O prato",
    text: "Receitas do cardápio, da entrada ao último gole.",
  },
} as const;

export const reservationContent = {
  eyebrow: "Reservas",
  title: "Reserve sua mesa",
  introduction: "Escolha o dia e o horário. Nós cuidamos do resto da noite.",
  notice: "Demonstração de portfólio: nada é enviado, guardado ou reservado de verdade.",
  formTitle: "Detalhes da reserva",
  stepsTitle: "Como funciona",
  steps: [
    { title: "Preencha", text: "Diga seu nome e escolha data, horário e pessoas." },
    { title: "Confira", text: "Se faltar alguma informação, mostramos o que completar." },
    { title: "Conclua", text: "A confirmação aparece na tela na mesma hora." },
  ],
  success: {
    title: "Reserva concluída",
    notice: "Demonstração de portfólio: nenhuma mesa foi reservada de verdade.",
  },
} as const;

export const contactContent = {
  eyebrow: "Sobre o projeto",
  title: "Gostou da Casa Bellora?",
  body: "O restaurante é fictício, mas o site foi desenhado e desenvolvido de verdade por Otávio Ribeiro. O projeto reúne narrativa editorial, cardápio digital, acessibilidade, responsividade e performance.",
  topicsTitle: "O que o projeto mostra",
  topics: [
    {
      title: "Design editorial",
      text: "Tipografia, espaço e fotografia conduzem a leitura, com uma identidade criada para o projeto.",
    },
    {
      title: "Cardápio digital",
      text: "Vinte e quatro itens com busca, filtros e consulta de ingredientes.",
    },
    {
      title: "Acessibilidade",
      text: "Navegação por teclado, contraste e respeito à preferência por menos movimento fazem parte do projeto desde o início.",
    },
  ],
} as const;

export const notFoundContent = {
  eyebrow: "Erro 404",
  title: "Esta mesa não foi encontrada",
  body: "O endereço pode ter mudado ou nunca ter feito parte deste menu.",
} as const;

export const policiesContent = {
  eyebrow: "Transparência",
  title: "Privacidade e termos de uso",
  introduction:
    "Casa Bellora é um projeto de portfólio sobre um restaurante que não existe. Esta página explica o que isso significa para quem visita o site.",
  updatedAt: "Atualizado em 23 de dezembro de 2026.",
  sections: [
    {
      title: "Um restaurante fictício",
      paragraphs: [
        "Nome, história, pratos, preços e ambiente foram criados para demonstração. Nada neste site é uma oferta, e não há venda, entrega ou atendimento.",
        "Os ingredientes também são demonstrativos. Não os use para decisões sobre alergias ou restrições alimentares.",
      ],
    },
    {
      title: "Reservas",
      paragraphs: [
        "A página de reservas é uma demonstração. Nenhuma mesa é reservada, e o site não envia nem armazena o que for preenchido. Ainda assim, prefira usar dados fictícios.",
      ],
    },
    {
      title: "Imagens ilustrativas",
      paragraphs: [
        "As fotografias de ambiente e gastronomia são imagens ilustrativas geradas por inteligência artificial. Elas não documentam um restaurante, pratos ou pessoas reais.",
      ],
    },
    {
      title: "Dados e cookies",
      paragraphs: [
        "O site não tem cadastro, não usa cookies e não inclui ferramentas de análise ou publicidade.",
        "Durante a visita, o navegador guarda a posição de rolagem das páginas para melhorar o uso do botão voltar. Essa informação fica no seu aparelho e é descartada quando a aba é fechada.",
        "O serviço que hospeda o site pode registrar dados técnicos de acesso, como endereço IP, data e navegador, para funcionamento e segurança.",
      ],
    },
    {
      title: "Uso do conteúdo",
      paragraphs: [
        "O site pode ser visitado livremente. Seus textos, código e imagens não têm licença de reutilização, salvo quando houver indicação específica.",
        "As fontes Cormorant Garamond e Inter são distribuídas sob a SIL Open Font License 1.1.",
      ],
    },
  ],
} as const;
