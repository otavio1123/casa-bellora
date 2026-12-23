# Componentes reutilizáveis

Catálogo conceitual para a próxima fase. Um item nesta lista não exige que cada componente tenha um arquivo próprio; composição e HTML semântico simples continuam preferíveis a abstrações prematuras.

## Princípios

- Tailwind CSS implementa tokens e utilitários; o design system pertence à Casa Bellora, não aos defaults da ferramenta.
- Variantes devem ser finitas e nomeadas por função, não por cor arbitrária.
- Componentes interativos expõem estados visíveis de foco, erro, desabilitado e carregamento quando aplicável.
- Lucide fornece ícones; texto visível continua obrigatório em ações críticas.
- HTML nativo é a primeira opção. Bibliotecas de componentes não estão aprovadas.
- Conteúdo vem de módulos tipados, não é codificado dentro de componentes genéricos.

## Fundação

| Componente/conceito | Responsabilidade                                                   | Variações/estado                       |
| ------------------- | ------------------------------------------------------------------ | -------------------------------------- |
| `DesignTokens`      | Cores, tipografia, espaçamento, largura, borda, sombra e movimento | claro, escuro e superfície fotográfica |
| `Container`         | Limitar largura e aplicar gutters fluidos                          | leitura, conteúdo, amplo, full-bleed   |
| `Stack`/`Cluster`   | Padrões simples de espaçamento quando evitarem repetição           | densidade e alinhamento limitados      |
| `VisuallyHidden`    | Texto apenas para tecnologia assistiva                             | sem variantes                          |
| `SkipLink`          | Saltar para `main`                                                 | oculto até foco, foco visível          |
| `ResponsiveImage`   | `picture`, dimensões, `srcset`, prioridade e alt                   | hero, conteúdo, decorativa             |

Não criar wrappers de layout se classes e elementos semânticos forem mais claros no ponto de uso.

## Estrutura global

### `SiteHeader`

- Contém marca, `PrimaryNav`, CTA de reserva e acionador mobile.
- Aplica `aria-current` à rota ativa.
- Não decide o conteúdo das páginas.
- Estados: topo, rolado se aprovado, menu aberto e foco interno.

### `MobileNavigation`

- Dialog/drawer rotulado, com lista de rotas e aviso demonstrativo.
- Abre pelo botão com `aria-expanded` e nome que muda conforme o estado.
- Fecha com `Escape`, seleção e ação explícita; restaura foco.
- Impede interação com o fundo enquanto aberto.

### `DisclosureBanner`

- O aviso de projeto fictício fica no rodapé (D-010).
- Não é dismissible, pois a transparência não é preferência temporária.
- Texto curto; links apenas se houver página explicativa aprovada.

### `SiteFooter`

- Marca, slogan, navegação, aviso fictício, crédito do autor e LinkedIn.
- Não contém endereço, horário, telefone, e-mail ou redes inventadas.

## Primitivos de interface

| Componente       | Contrato conceitual                                   | Estados mínimos                                           |
| ---------------- | ----------------------------------------------------- | --------------------------------------------------------- |
| `Button`         | Ação com `button`; ícone opcional                     | primary, secondary, quiet; hover, focus, active, disabled |
| `TextLink`       | Navegação com link real                               | default, inverse, inline; visited quando útil             |
| `Icon`           | Wrapper de Lucide para tamanho/traço consistentes     | decorativo ou nomeado pelo texto adjacente                |
| `Badge`          | Metadado curto, nunca único indicador                 | neutral e accent                                          |
| `Notice`         | Informação demonstrativa ou alerta editorial          | info, caution, success, error                             |
| `Divider`        | Separação visual sem ruído semântico                  | claro/escuro                                              |
| `Price`          | Formatação BRL e rótulo opcional                      | card, dialog, destaque                                    |
| `SectionHeading` | Eyebrow, título, texto e ação opcional                | alinhado à esquerda ou editorial central                  |
| `PageIntro`      | H1 e contexto único por rota, sobre faixa verde-oliva | com ou sem descrição; conteúdo adicional opcional         |

`Button` não deve ser usado para navegação, e links não devem simular botões sem semântica de link.

## Cardápio

> Na implementação, a página do cardápio usa listas tipográficas por categoria (`MenuSection`) com uma fotografia por grupo, e o `DishCard` aparece nos destaques da página inicial. Busca, opções e modal estão em `app/features/menu`.

### `MenuPreview`

- Lista de itens do cardápio com nome, linha pontilhada decorativa e preço.
- Os itens vêm de `previewItems`, em `app/content/menu.ts`.

### `DishCard`

- Tamanhos `large`, para o prato principal, e `small`, para os demais.

**Dados:** `name`, `description`, `priceInCents`, imagem opcional, categoria e `onOpenDetails`.

**Comportamento:** apresenta um único botão “Ver detalhes”; o card inteiro não deve conter alvos concorrentes. Sem imagem, mantém proporção e usa superfície gráfica neutra, não imagem externa automática.

### `MenuSearch`

- Campo do tipo `search` com label visível ou persistentemente acessível.
- Botão limpar aparece quando há valor e tem nome específico.
- Atualiza `q` na URL com debounce curto apenas se necessário; Enter não deve recarregar a página.
- A busca ignora caixa e diacríticos.

### `CategoryFilter`

- Conjunto de links ou botões com estado selecionado inequívoco.
- Atualiza `categoria` na query string.
- “Todos” remove o parâmetro, evitando valores padrão redundantes.
- Rolagem horizontal mobile mantém foco visível e não sequestra gestos verticais.

### `ActiveFilters`

- Durante uma busca, mostra a contagem e “Ver cardápio completo”; a categoria ativa aparece na própria linha de categorias.
- Deve refletir somente parâmetros válidos; parâmetros desconhecidos são ignorados ou normalizados.

### `ResultsSummary`

- Exibe contagem visível.
- Região `aria-live="polite"` dedicada anuncia mudanças consolidadas, sem repetir cada tecla.

### `DishDialog`

- Modal acessível para fotografia, nome, descrição, preço, ingredientes e aviso.
- Recomendação: avaliar o elemento nativo `<dialog>` antes de criar uma implementação customizada.
- Requisitos: título associado, descrição útil, foco inicial previsível, contenção de foco, `Escape`, botão fechar, fundo inerte, bloqueio de rolagem e retorno ao acionador.
- Fechar não altera busca, filtros ou posição sem necessidade.
- Não codificar modal na URL no MVP.

### `MenuEmptyState`

- Informa ausência de resultados, mostra critérios e oferece limpeza.
- Não usa ilustração como única explicação.

## Galeria e conteúdo editorial

| Componente       | Uso                                      | Restrições                                         |
| ---------------- | ---------------------------------------- | -------------------------------------------------- |
| `EditorialSplit` | Texto e imagem em composição assimétrica | ordem semântica fixa e empilhamento mobile         |
| `ManifestoBlock` | Frase curta de marca                     | não usar como heading artificial                   |
| `PrincipleCard`  | Tempo, Matéria, Presença                 | número, título e texto; sem interação              |
| `GalleryGrid`    | Grupos A casa/O gesto/O prato            | ordem de DOM acompanha leitura                     |
| `ImageFigure`    | Imagem, legenda e crédito                | `figcaption` somente quando houver conteúdo real   |
| `FeaturedDishes` | Seleção da mesma fonte do menu           | sem duplicar dados nem criar carrossel obrigatório |

## Formulários

### `FormField`

- Compõe label, controle, descrição e erro com IDs estáveis.
- Não esconde label após preenchimento.
- Erro é textual, associado por `aria-describedby` e acompanhado por estilo não dependente de cor.

### `ErrorSummary`

- Recebe foco programático após envio inválido.
- Lista links para campos com erro.
- Não substitui mensagens junto aos campos.

### `ReservationForm`

- Os campos não têm atributo `name`: um envio nativo antes da hidratação não coloca valores na URL.

- Estado local e efêmero; sem biblioteca inicialmente.
- Campos: nome, data, horário, pessoas e observações opcionais.
- Não inclui e-mail, telefone, consentimento de marketing ou checkbox enganoso.
- Submissão chama apenas validação e mudança de estado local.

### `ReservationConfirmation`

- Afirma que nenhuma reserva foi criada e nenhum dado foi armazenado.
- Permite reiniciar, limpando o estado em memória.
- Resumo de valores é opcional e nunca persiste após navegação/reload.

## SEO e roteamento

### `RouteMeta`

Contrato de dados por rota para título, descrição, canonical, robots, Open Graph e imagem social. No modo recomendado do React Router, preferir a API de metadados da rota a um componente que manipule `document.head` após hidratação.

### `NotFoundView`

Conteúdo compartilhado pela rota catch-all do cliente e pelo documento estático `404.html`. A renderização direta na Vercel deve manter status HTTP 404; a navegação interna mantém a experiência do roteador.

### `RouteAnnouncer`

Se o React Router e os headings não produzirem anúncio suficiente em navegação cliente, adicionar mecanismo discreto que anuncie o novo título e mova foco conforme política testada. Não mover foco em mudanças de filtro/query.

## Ícones Lucide previstos

| Ícone conceitual         | Contexto              | Texto necessário                |
| ------------------------ | --------------------- | ------------------------------- |
| Menu / X                 | navegação mobile      | “Abrir menu” / “Fechar menu”    |
| Search / X               | busca e limpeza       | label do campo / “Limpar busca” |
| SlidersHorizontal        | filtros               | “Filtros” visível               |
| ArrowRight               | links editoriais      | decorativo ao lado do texto     |
| Calendar / Clock / Users | formulário            | labels permanecem visíveis      |
| Check                    | confirmação simulada  | heading e explicação textual    |
| Info                     | avisos demonstrativos | texto completo ao lado          |

Ícones devem ser importados individualmente. Nenhuma ação usa apenas um glifo sem nome acessível.

## Matriz de uso por página

| Página   | Componentes principais                                                                      |
| -------- | ------------------------------------------------------------------------------------------- |
| Início   | `PageIntro`/hero, `FeaturedDishes`, `EditorialSplit`, `GalleryGrid`, `Notice`               |
| História | `PageIntro`, `ManifestoBlock`, `PrincipleCard`, `ImageFigure`                               |
| Cardápio | `MenuSearch`, `CategoryFilter`, `ActiveFilters`, `DishCard`, `DishDialog`, `MenuEmptyState` |
| Galeria  | `PageIntro`, `GalleryGrid`, `ImageFigure`                                                   |
| Reservas | `Notice`, `ReservationForm`, `FormField`, `ErrorSummary`, `ReservationConfirmation`         |
| Contato  | `PageIntro`, `PrincipleCard`, `Notice`                                                      |
| 404      | `NotFoundView`, `Button`/`TextLink`, `ResponsiveImage`                                      |

## Critérios de pronto para componentes

- API mínima, tipada e sem props booleanas ambíguas em excesso.
- Sem dependência de posição na página para funcionar.
- Estados documentados aparecem no protótipo e nos testes relevantes.
- Interações completas por teclado e leitor de tela quando aplicável.
- `prefers-reduced-motion` elimina deslocamentos não essenciais.
- Cores vêm de tokens semânticos; nenhum componente usa hex isolado.
- Conteúdo de negócio vem dos módulos locais e aceita caracteres de português.
- Testes cobrem comportamento público, não nomes de classe Tailwind ou detalhes internos.
