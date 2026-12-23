# Sistema de design

Direção consolidada para o planejamento visual. A paleta e as famílias tipográficas foram autorizadas; combinações, pesos e tokens ainda devem passar por testes de contraste, protótipos e avaliação com fotografias reais.

## Conceito

**Elegância acolhedora:** editorial sem rigidez, materiais naturais, bastante respiro, fotografia quente e interação discreta. A identidade deve parecer contemporânea e autoral, sem imitar restaurantes de referência ou recorrer a clichês decorativos italianos.

## Paleta inicial

| Token conceitual | Valor     | Uso sugerido                                 | Observação                                   |
| ---------------- | --------- | -------------------------------------------- | -------------------------------------------- |
| `olive-900`      | `#233D32` | Fundo escuro, navegação, títulos sobre creme | Candidato principal de marca                 |
| `cream-100`      | `#F4EFE5` | Fundo principal                              | Evitar texto dourado pequeno sobre creme     |
| `brown-700`      | `#563A29` | Acentos terrosos, títulos secundários        | Validar contraste por combinação             |
| `gold-500`       | `#B9985C` | Filetes e detalhes decorativos               | Não usar sozinho para texto normal ou estado |
| `graphite-900`   | `#242424` | Texto principal sobre creme                  | Alta legibilidade esperada                   |

Tokens semânticos propostos devem referenciar a paleta: `color-bg`, `color-surface`, `color-text`, `color-text-inverse`, `color-accent`, `color-border`, `color-focus`, `color-error` e `color-success`. Estados de erro e sucesso ainda precisam de cores próprias acessíveis; não derivar significado apenas da cor.

### Contrato com Tailwind

- Registrar os cinco valores como tokens de marca, não como classes hex arbitrárias.
- Expor tokens semânticos para fundo, superfície, texto, borda, foco e ações; componentes consomem semântica, não o nome da cor bruta.
- Manter variáveis CSS como fonte de verdade para permitir uso em estilos globais e utilitários.
- Não adotar a paleta padrão do Tailwind como identidade; cores auxiliares de erro/sucesso só entram após contraste validado.
- Não criar plugin ou preset publicável: o tema pertence somente a esta aplicação.

## Contraste

- Validar cada par final com ferramenta que implemente WCAG 2.2.
- Grafite sobre creme e creme sobre oliva são combinações preferenciais a confirmar.
- Dourado funciona como ornamento, borda grossa ou detalhe; para texto, combinar com fundo que atinja o contraste exigido.
- Links devem ter pelo menos um indicador além da cor, como sublinhado.
- O anel de foco deve ser visível em superfícies claras, escuras e fotográficas.

## Tipografia

- **Display/editorial:** Cormorant Garamond para títulos, números editoriais e citações curtas.
- **Leitura/interface:** Inter para corpo, navegação, filtros, preços e formulários.

Ambas foram verificadas nas fontes oficiais sob SIL Open Font License 1.1, compatível com self-hosting e incorporação mediante preservação do aviso de copyright e da licença. Baixar somente arquivos oficiais em WOFF2 na implementação; preservar notices conforme [assets.md](assets.md). Usar `font-display: swap` e limitar a Cormorant Garamond a pesos 500/600 e a Inter a 400/500/600, sujeitos a teste visual. Itálico entra apenas se o layout comprovar necessidade.

Escala fluida sugerida:

| Papel   | Faixa sugerida                           | Uso                                                  |
| ------- | ---------------------------------------- | ---------------------------------------------------- |
| Display | `clamp(4rem, 11vw, 9.5rem)`              | Hero, uma ocorrência curta                           |
| H1      | `clamp(2.5rem, 6vw, 5.25rem)`            | Título de página                                     |
| H2      | `clamp(1.75rem, 3vw, 3rem)`              | Seções                                               |
| H3      | `clamp(1.25rem, 2vw, 1.75rem)`           | Cards e subseções                                    |
| Corpo   | `clamp(1rem, 0.3vw + 0.94rem, 1.125rem)` | Leitura                                              |
| Meta    | `0.875rem`                               | Rótulos auxiliares, nunca informação crítica isolada |

Corpo deve manter aproximadamente 45–75 caracteres por linha e `line-height` entre 1,5 e 1,7. Não usar caixa alta em blocos longos.

**Exceção registrada (D-016):** Display e H1 passam da faixa de 48 a 72 px sugerida no manual de landing pages. O tamanho faz parte do visual aprovado em D-012 e foi mantido.

## Espaçamento e layout

- Base sugerida: 4 px, com passos úteis de 8, 12, 16, 24, 32, 48, 64, 96 e 128 px.
- Container de leitura: cerca de 70–75 caracteres.
- Container visual: máximo aproximado de 1440 px, com gutter fluido.
- Grid: uma coluna no mobile, composições assimétricas progressivas em telas maiores.
- Breakpoints devem responder ao conteúdo; não assumir aparelhos específicos.
- Bordas, raios e sombras devem ser contidos. Materiais e espaço fazem mais trabalho que efeitos.

## Componentes essenciais

| Componente          | Estados mínimos                                                |
| ------------------- | -------------------------------------------------------------- |
| Link                | padrão, hover, foco, visitado quando útil                      |
| Botão               | padrão, hover, foco, ativo, desabilitado, ocupado se aplicável |
| Campo               | vazio, preenchido, foco, erro, desabilitado                    |
| Filtro/chip         | inativo, ativo, foco, desabilitado                             |
| Card de prato       | padrão, foco do link, imagem ausente                           |
| Navegação           | desktop, mobile fechado/aberto, rota atual                     |
| Aviso demonstrativo | informativo e persistente, sem parecer erro                    |
| Dialog, se aprovado | fechado/aberto, foco contido, fechamento explícito             |

Elementos nativos devem ser priorizados. Cards não devem transformar grandes áreas ambíguas em múltiplos alvos; deve existir um alvo principal claro.

## Fotografia e direção de arte

- Luz quente e natural, cores terrosas, textura real de alimentos e composição editorial.
- Alternar detalhes gastronômicos, gestos de preparo e planos de ambiente para evitar monotonia.
- Evitar aparência excessivamente artificial, comida impossível, marcas visíveis e pessoas identificáveis sem autorização.
- Reservar área segura para texto apenas quando a foto foi escolhida para essa composição.
- Aplicar overlays somente quando necessários para contraste; nunca substituir uma imagem inadequada por filtro pesado.

## Arco e superfícies escuras

- `.arch` e `.arch-frame` dão forma de arco à fotografia. Usar com moderação: hoje, na abertura e na história da página inicial, em uma fotografia de História e na de Reservas.
- `.surface-dark` ajusta texto, links e foco sobre verde-oliva e marrom. Usar em toda seção escura.

## Iconografia

Ícones são suporte, não substitutos de rótulos em ações críticas. O estilo deve ser linear, simples e consistente. A decisão entre Lucide e SVGs locais depende da quantidade final. Todo ícone decorativo recebe `aria-hidden="true"`; ícones informativos precisam de nome acessível via texto visível ou alternativa equivalente.

## Movimento

- Duração típica: 150–300 ms; revelar conteúdo editorial pode chegar a 500 ms sem atrasar leitura.
- Preferir `opacity` e `transform`, evitando animar propriedades de layout.
- Nada inicia automaticamente de forma contínua.
- `.reveal` surge ao entrar na tela com `animation-timeline: view()`, somente em CSS. Onde não há suporte, ou com movimento reduzido, o conteúdo aparece normalmente.
- Não usar `.reveal` em formulários, filtros ou resultados do cardápio, que mudam por ação da pessoa.
- `.zoomable` amplia a fotografia em 4% ao passar o mouse.
- Com `prefers-reduced-motion: reduce`, remover deslocamentos, paralaxe e sequências; preservar apenas mudanças instantâneas necessárias.
- Nenhuma função depende de animação ou gesto fino.

## Tom de voz

- Calmo, sensorial e conciso.
- Português natural, sem italianismos decorativos em excesso.
- Sem alegações de tradição, origem, prêmio ou atendimento que possam ser confundidas com fatos reais.
- Avisos de portfólio são discretos e ficam nos pontos definidos em D-010.

A referência completa de slogan, história, mensagens e cardápio está em [content.md](content.md).

## Checklist de aprovação visual

- Paleta testada em todos os pares de texto e estados.
- Tipografias licenciadas e legíveis em português.
- Layout validado a 320 px, 200% de zoom e telas largas.
- Estados de foco e erro estão no protótipo, não apenas o estado ideal.
- Fotografias possuem prova de licença e crop responsivo previsto.
- Interface é reconhecivelmente própria quando comparada às referências.
