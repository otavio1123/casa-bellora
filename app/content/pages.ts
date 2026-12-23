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
  eyebrow: "Projeto conceitual · Ristorante italiano fictício",
  title: "Casa Bellora",
  slogan: "Onde o tempo encontra a mesa.",
  introduction:
    "Uma experiência editorial inspirada na gastronomia italiana contemporânea, criada para apresentar ambiente, cardápio e interação digital.",
  manifesto,
  featured: {
    title: "Da nossa mesa imaginária",
    notice: "Cardápio e preços demonstrativos, criados para fins de portfólio.",
  },
  history: {
    title: "Uma casa imaginada entre o fogo, a matéria e o tempo",
    text: "Imaginamos um lugar em que o jantar começa antes do primeiro prato. Está na luz baixa sobre o linho, no som da massa sendo aberta e na conversa que encontra seu próprio ritmo.",
  },
  ambience: { title: "Luz quente, gestos silenciosos, encontros demorados" },
  reservation: {
    title: "Experimente reservar uma mesa",
    text: "Esta é uma simulação local. Os dados preenchidos não serão enviados, armazenados ou usados para contato.",
  },
} as const;

export const historyContent = {
  eyebrow: "História conceitual",
  title: "Uma casa imaginada ao redor da mesa",
  notice: "Casa Bellora é um restaurante fictício criado para este projeto de portfólio.",
  opening:
    "Casa Bellora nasceu de uma pergunta: como seria uma casa italiana desenhada para o tempo presente, mas ainda guiada pelos rituais que fazem uma refeição permanecer na memória?",
  paragraphs: [
    "Imaginamos um lugar em que o jantar começa antes do primeiro prato. Está na luz baixa sobre o linho, no som da massa sendo aberta, no perfume das ervas aquecidas e na conversa que encontra seu próprio ritmo. Aqui, tradição não é cenário. É ponto de partida.",
    "A cozinha conceitual da Bellora aproxima receitas italianas de ingredientes sazonais e gestos contemporâneos. Massas, vegetais, peixes e preparos lentos dividem o cardápio sem excesso. Cada prato procura preservar o sabor reconhecível de seus ingredientes e acrescentar apenas o necessário.",
    "O ambiente segue a mesma ideia: madeira escura, pedra, latão envelhecido, tecidos naturais e o verde profundo das folhas de oliveira. Nada precisa disputar atenção com a mesa.",
    "Bellora não representa uma cidade, família ou restaurante real. É uma casa imaginada para celebrar aquilo que a boa mesa faz melhor: aproximar pessoas e devolver valor ao tempo.",
  ],
  manifesto: `${manifesto} Casa Bellora é uma Itália imaginada com os olhos de agora.`,
  principlesTitle: "O que guia a casa",
} as const;

export const menuContent = {
  eyebrow: "Preços demonstrativos · BRL",
  title: "Cardápio da casa",
  introduction:
    "Receitas italianas imaginadas com ingredientes sazonais, massas e preparos de fogo baixo.",
  notice: "Cardápio e preços demonstrativos, criados para fins de portfólio.",
  allergens:
    "Ingredientes são demonstrativos. Em um restaurante real, confirme alergênicos e risco de contaminação diretamente com a equipe responsável.",
  empty: {
    title: "Nenhum prato combina com estes critérios",
    text: "Limpe os filtros ou tente outra busca.",
  },
} as const;

export const galleryContent = {
  eyebrow: "Atmosfera conceitual",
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
    text: "Receitas do cardápio demonstrativo, da entrada ao último gole.",
  },
  notice:
    "Imagens ilustrativas de um restaurante fictício. Elas não representam um lugar, prato ou evento real.",
} as const;

export const reservationContent = {
  eyebrow: "Demonstração interativa",
  title: "Simule sua reserva",
  introduction: "Preencha dados fictícios para conhecer o comportamento do formulário.",
  notice:
    "Esta é uma simulação local. Os dados preenchidos não serão enviados, armazenados ou usados para contato.",
  formTitle: "Dados da simulação",
  stepsTitle: "Como funciona",
  steps: [
    { title: "Preencha", text: "Use um nome fictício e escolha data, horário e pessoas." },
    { title: "Confira", text: "O próprio navegador verifica os campos e aponta o que falta." },
    { title: "Conclua", text: "A confirmação aparece na tela, e nada sai do seu aparelho." },
  ],
  success: {
    title: "Simulação concluída",
    text: "Nenhuma reserva foi criada e nenhum dado foi armazenado.",
  },
} as const;

export const contactContent = {
  eyebrow: "Sobre este projeto",
  title: "Uma casa que existe apenas como conceito",
  body: "Casa Bellora é um exercício de design e desenvolvimento frontend. O projeto explora narrativa editorial, cardápio digital, acessibilidade, responsividade e performance.",
  notice:
    "Casa Bellora não possui endereço, telefone, e-mail comercial, redes sociais ou horário de atendimento.",
  topicsTitle: "O que o projeto explora",
  topics: [
    {
      title: "Design editorial",
      text: "Tipografia, espaço e fotografia conduzem a leitura, com uma identidade criada para o projeto.",
    },
    {
      title: "Cardápio digital",
      text: "Pratos fictícios organizados em dados próprios, planejados para busca, filtros e consulta de ingredientes.",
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
  updatedAt: "Atualizado em 22 de dezembro de 2026.",
  sections: [
    {
      title: "Um restaurante fictício",
      paragraphs: [
        "Nome, história, pratos, preços e ambiente foram criados para demonstração. Nada neste site é uma oferta, e não há venda, entrega ou atendimento.",
        "Os ingredientes também são demonstrativos. Não os use para decisões sobre alergias ou restrições alimentares.",
      ],
    },
    {
      title: "Reservas simuladas",
      paragraphs: [
        "A página de reservas é uma simulação. Nenhuma mesa é reservada, e o site não envia nem armazena o que for preenchido. Ainda assim, prefira usar dados fictícios.",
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
