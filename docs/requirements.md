# Requisitos e critérios de aceitação

Os identificadores abaixo devem ser usados em issues, testes e pull requests. “Deve” representa requisito do MVP; itens futuros ficam no [roadmap](roadmap.md).

## Requisitos funcionais

### RF-01 — Navegação global

O site deve oferecer cabeçalho, navegação responsiva, rodapé e indicador de página atual em todas as rotas públicas.

**Critérios de aceitação**

- As seis páginas de conteúdo são alcançáveis sem digitar URL; a 404 é alcançada por uma rota desconhecida e oferece recuperação.
- O menu móvel abre, fecha, devolve o foco ao acionador e fecha com `Escape`.
- A rota ativa é comunicada visualmente e por `aria-current="page"`.
- Há link “Pular para o conteúdo” funcional.

### RF-02 — Página inicial

A página inicial deve apresentar proposta, pratos em destaque, ambiente e chamadas para cardápio e reserva.

**Critérios de aceitação**

- O primeiro viewport identifica nome, natureza italiana. O caráter fictício aparece no rodapé (D-010).
- As chamadas conduzem às rotas corretas.
- Pratos em destaque são derivados da mesma fonte de dados do cardápio, sem duplicação manual.

### RF-03 — História

A página deve contar uma narrativa original e fictícia, sem alegações verificáveis sobre pessoas ou estabelecimentos reais.

**Critérios de aceitação**

- O rodapé informa que o restaurante é fictício.
- Não há nomes de chefs reais, prêmios, imprensa ou datas apresentadas como fatos comerciais.
- A leitura mantém ordem semântica coerente sem depender da composição visual.

### RF-04 — Cardápio por categorias

O cardápio deve listar pratos demonstrativos organizados em categorias.

**Critérios de aceitação**

- Cada prato possui identificador, nome, descrição, categoria e preço demonstrativo válidos.
- O conjunto inicial contém 24 itens únicos nas seis categorias de [content.md](content.md).
- Categorias podem ser percorridas por links ou controles operáveis por teclado.
- Estado vazio e erro de dados têm mensagens compreensíveis.
- Preços são formatados de modo consistente, com o caráter demonstrativo informado nas políticas.

### RF-05 — Busca e filtros

O cardápio deve permitir busca textual e filtros aprovados de categoria ou atributos alimentares.

**Critérios de aceitação**

- A busca considera nome, descrição e ingredientes, ignorando maiúsculas e diacríticos.
- Resultados atualizam localmente e a quantidade é anunciada de forma não intrusiva.
- É possível combinar critérios, visualizar os filtros ativos e limpar todos.
- Busca e categoria válidas são refletidas na query string; reload, voltar/avançar e URL compartilhada restauram o mesmo estado.
- Parâmetros inválidos não quebram a página e são ignorados ou normalizados de forma previsível.
- Nenhum atributo alimentar é exibido sem revisão do conteúdo; alegações médicas como “livre de alérgenos” são proibidas.

### RF-06 — Detalhes do prato

Cada prato deve expor descrição, ingredientes, preço e informações alimentares disponíveis.

**Critérios de aceitação**

- O detalhe é acessível por teclado e não depende apenas de hover.
- O detalhe abre em modal com nome acessível, foco inicial, contenção de foco, `Escape`, botão de fechar e retorno de foco ao card acionador.
- A fotografia possui texto alternativo útil ou `alt=""` quando decorativa.
- Existe aviso para tratar alergias com a equipe, e as políticas informam que os ingredientes são demonstrativos; não se promete ausência de contaminação cruzada.

### RF-07 — Galeria

A galeria deve apresentar pratos e ambiente em diferentes proporções sem perda de acesso ao conteúdo.

**Critérios de aceitação**

- Imagens usam dimensões reservadas, variantes responsivas e carregamento tardio fora do primeiro viewport.
- O layout funciona a partir de 320 px sem rolagem horizontal da página.
- Ampliação, se implementada, é operável por teclado e não é necessária para compreender a imagem.

### RF-08 — Reserva demonstrativa

O formulário deve simular uma solicitação de reserva apenas no navegador.

**Critérios de aceitação**

- Antes dos campos, informa que a reserva não será enviada, confirmada ou armazenada.
- Campos mínimos: nome, data, horário, número de pessoas e observações opcionais; e-mail/telefone não são solicitados no MVP.
- Validação ocorre no envio e associa mensagens aos campos, preservando valores e levando o foco ao resumo de erros.
- Sucesso mostra o resumo da reserva, o aviso de que nenhuma mesa foi reservada e permite reiniciar.
- Nenhuma requisição de rede, `localStorage`, cookie ou analytics contém valores do formulário.

### RF-09 — Contato demonstrativo

A página de contato deve explicar como uma página comercial poderia organizar informações sem publicar canais ou localização enganosos.

**Critérios de aceitação**

- Endereço, telefone e e-mail reais não são inventados nem vinculados.
- A página afirma que não existem endereço, telefone, e-mail comercial, redes sociais ou atendimento; não usa placeholders que pareçam canais reais.
- Não há formulário de contato no MVP.

### RF-10 — Página 404

Rotas desconhecidas devem mostrar uma página personalizada com recuperação simples.

**Critérios de aceitação**

- A página informa que o conteúdo não foi encontrado.
- Há links funcionais para início e cardápio.
- Título e metadados indicam “Página não encontrada” e recomendam não indexar.

### RF-11 — Transparência permanente

O caráter fictício deve ser informado de forma discreta em toda a experiência (D-010).

**Critérios de aceitação**

- Todas as páginas apresentam aviso no rodapé.
- Reserva e contato recebem aviso contextual.
- Não há schema, mapa, review, contador ou chamada que sugira uma operação comercial real.

### RF-12 — Privacidade e termos

A página `/politicas` deve explicar o caráter fictício do projeto e o tratamento de dados.

**Critérios de aceitação**

- É alcançável pelo rodapé de todas as páginas.
- Descreve somente o comportamento real do site; qualquer mudança em dados, cookies ou terceiros exige revisão do texto.
- Não inventa empresa, responsável legal ou canal de contato.

## Requisitos não funcionais

### RNF-01 — Responsividade e compatibilidade

- Funcionar de 320 px a 1440 px ou mais, sem perda de conteúdo e sem rolagem horizontal não intencional.
- Suportar as duas versões estáveis mais recentes de Chrome, Edge, Firefox e Safari na data do lançamento.
- Ser utilizável com zoom de 200% e reflow equivalente a 320 CSS px.

### RNF-02 — Acessibilidade

- Alvo: WCAG 2.2 nível AA nos fluxos do MVP.
- Contraste mínimo: 4,5:1 para texto normal e 3:1 para texto grande e componentes gráficos essenciais.
- Foco sempre visível, ordem lógica e alvos de interação com no mínimo 24 × 24 CSS px, preferindo 44 × 44.
- Respeitar `prefers-reduced-motion`; nenhum conteúdo deve exigir animação.
- Critério de aceite: zero violações críticas ou sérias no axe nas páginas-chave e aprovação do checklist manual de [testing.md](testing.md).

### RNF-03 — Desempenho

Metas para páginas públicas em mobile, avaliadas em build de produção e usadas como orçamento, não como promessa absoluta de laboratório:

- Lighthouse Performance ≥ 90 em execução controlada documentada.
- LCP ≤ 2,5 s, CLS ≤ 0,1 e INP ≤ 200 ms quando mensurável em dados de campo; em laboratório, usar aproximações documentadas.
- JavaScript inicial próprio e de terceiros: alvo gzip ≤ 170 kB, revisado se a fotografia ou o roteamento exigirem ajuste.
- Imagem hero: alvo ≤ 250 kB na variante móvel; imagens abaixo da dobra com lazy loading.
- Fontes: no máximo duas famílias e, idealmente, até quatro arquivos no carregamento inicial.

### RNF-04 — SEO e compartilhamento

- Cada rota indexável possui título, descrição, URL canônica e imagem social próprios.
- As seis rotas conhecidas devem ter HTML prerenderizado com metadados próprios (P-004).
- Acesso direto às rotas conhecidas retorna HTTP 200; uma URL desconhecida retorna `404.html` com HTTP 404 na Vercel.
- `sitemap.xml`, `robots.txt`, favicon e manifesto básico são definidos antes da publicação.
- A 404 e estados demonstrativos que não devam aparecer em busca recebem `noindex`.
- Dados estruturados não podem afirmar que Casa Bellora é um negócio real. Detalhes em [seo.md](seo.md).

### RNF-05 — Privacidade e segurança

- Nenhum dado pessoal é enviado, persistido ou incluído em logs.
- Dependências são fixadas em lockfile, auditadas e reduzidas ao necessário.
- Não incluir segredos no cliente ou repositório.
- Cabeçalhos de segurança compatíveis com hospedagem estática são definidos antes do deploy. Detalhes em [security.md](security.md).

### RNF-06 — Qualidade e manutenibilidade

- TypeScript em modo estrito, sem `any` não justificado.
- Componentes têm responsabilidade clara; dados de conteúdo não ficam espalhados no JSX.
- Lint, verificação de tipos, testes e build devem passar no CI.
- Funcionalidade crítica possui testes proporcionais ao risco, conforme [testing.md](testing.md).

### RNF-07 — Conteúdo e direitos

- Todo texto é original ou licenciado.
- Todo ativo tem fonte, autor, licença, prova e transformações registradas.
- Nenhum ativo de referência é copiado por conveniência.
- Critério de aceite: inventário de [assets.md](assets.md) preenchido e revisado antes do deploy.

## Rastreabilidade mínima

| Área             | Requisitos                 | Verificação principal                  |
| ---------------- | -------------------------- | -------------------------------------- |
| Navegação        | RF-01, RF-10               | Teste de integração + teclado          |
| Conteúdo         | RF-02, RF-03, RF-09, RF-11 | Revisão editorial e manual             |
| Cardápio         | RF-04 a RF-06              | Unitário + integração + acessibilidade |
| Galeria          | RF-07                      | Visual, responsivo e performance       |
| Reserva          | RF-08                      | Integração, rede e privacidade         |
| Qualidade global | RNF-01 a RNF-07            | CI, auditorias e checklist de release  |

## Critérios de aceitação da próxima fase — Fundação técnica

Estes critérios autorizam a avaliação da Fase 03, mas não iniciam a implementação sem aprovação explícita:

- Projeto criado com React, TypeScript estrito e Vite, sem backend ou função serverless.
- Tailwind usa os cinco tons aprovados por tokens semânticos próprios; não há hex espalhado nos componentes.
- Cormorant Garamond e Inter vêm de fonte oficial, em WOFF2, com copyright e SIL OFL 1.1 preservados.
- React Router expõe as seis rotas, uma catch-all e títulos mínimos por rota.
- O spike de P-004 demonstra HTML estático por rota, navegação direta e estratégia de `404.html`; qualquer falha reabre a decisão antes das páginas completas.
- ESLint, Prettier, TypeScript, Vitest e React Testing Library têm scripts locais reprodutíveis e passam em um teste inicial.
- Lucide é importado por ícone; Motion, analytics, biblioteca de estado e biblioteca de formulário não aparecem nas dependências.
- Shell global contém skip link, cabeçalho, navegação acessível, `main` e rodapé.
- Menu mobile abre/fecha com teclado, restaura foco e respeita movimento reduzido.
- Tokens tipográficos, espaçamento, cores, foco e container estão documentados no código sem implementar o visual completo das páginas.
- Nenhum ativo fotográfico entra sem registro em [assets.md](assets.md).
- Não existem requisições para reserva, contato, cardápio ou analytics.
- `lint`, formatação, verificação de tipos, testes e build passam; `git diff --check` permanece limpo.
