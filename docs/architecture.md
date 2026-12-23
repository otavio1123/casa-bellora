# Arquitetura

O desenho privilegia uma única aplicação frontend, conteúdo local e poucas camadas. A base React/TypeScript/Vite e as ferramentas marcadas como aprovadas abaixo foram autorizadas em 22/12/2026. A estratégia de prerender (P-004) foi aprovada e validada localmente na Fase 03; falta confirmá-la em um deploy real na Vercel. Não há justificativa para monorepo, gerenciamento de estado global, API ou design system publicado como pacote no MVP.

## Avaliação da stack

| Tecnologia               | Avaliação                                                                                             | Estado para o MVP                           |
| ------------------------ | ----------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| React                    | Adequado para filtros, formulário e componentes reutilizáveis; exige disciplina no JavaScript inicial | Aprovado                                    |
| TypeScript               | Reduz erros na modelagem do cardápio e contratos entre componentes                                    | Aprovado em modo estrito                    |
| Vite                     | Build e desenvolvimento compatíveis com React Router e saída estática                                 | Aprovado; em uso                            |
| Tailwind CSS             | Produtivo para tokens e responsividade; os defaults não serão a identidade                            | Aprovado com design system próprio          |
| React Router             | Sete experiências e prerender justificam roteamento declarativo                                       | Aprovado em Framework Mode (P-004)          |
| Lucide React             | Ícones consistentes e importáveis individualmente                                                     | Aprovado                                    |
| Motion                   | Desnecessário para as transições discretas planejadas                                                 | Fora da fundação; usar CSS                  |
| ESLint                   | Detecta problemas estáticos de React/TypeScript                                                       | Aprovado                                    |
| Prettier                 | Padroniza formatação; não substitui lint                                                              | Aprovado                                    |
| Vitest + Testing Library | Adequados para lógica e comportamento acessível                                                       | Aprovados                                   |
| GitHub Actions           | Adequado para verificações em pull requests                                                           | Aprovado em P-015; publica no Pages (D-015) |
| Vercel                   | Suporta arquivos estáticos, previews, headers e `404.html`                                            | Aprovada como hospedagem prevista           |

## Modelo de execução

1. O build gera HTML estático para cada rota pública aprovada.
2. O navegador carrega o documento da rota e o React o hidrata para navegação cliente.
3. Conteúdo editorial e cardápio são importados de módulos locais tipados.
4. Busca e filtros são lidos da query string, normalizados e aplicados em memória; não há API ou cache remoto.
5. A reserva é validada em memória e descartada ao atualizar ou sair da página.
6. Imagens são servidas como arquivos estáticos em variantes otimizadas.

## Limites internos

- **App:** composição, providers estritamente necessários, layout e rotas.
- **Pages:** composição de cada rota; não concentram lógica reutilizável.
- **Features:** comportamentos de negócio local, como filtrar o cardápio e validar a reserva.
- **Components:** elementos de interface reutilizáveis e sem conhecimento de rotas específicas.
- **Content/data:** textos estruturados e dados tipados, separados da renderização.
- **Lib:** utilitários puros, configuração e funções transversais pequenas.
- **Styles/assets:** tokens globais e arquivos estáticos licenciados.

Dependências apontam das páginas para features/componentes/dados. Componentes compartilhados não importam páginas. Recursos não se comunicam por estado global; compartilhamento ocorre por props, composição ou URL quando útil.

## Estrutura de diretórios proposta

```text
.
├── app/
│   ├── assets/
│   │   └── fonts/
│   ├── components/
│   │   ├── layout/
│   │   └── ui/
│   ├── content/
│   │   ├── gallery.ts
│   │   ├── menu.ts
│   │   └── site.ts
│   ├── features/
│   │   ├── menu/
│   │   └── reservation/
│   ├── lib/
│   │   ├── format.ts
│   │   └── seo.ts
│   ├── routes/
│   │   ├── contact.tsx
│   │   ├── gallery.tsx
│   │   ├── history.tsx
│   │   ├── home.tsx
│   │   ├── menu.tsx
│   │   ├── not-found.tsx
│   │   └── reservation.tsx
│   ├── styles/
│   │   ├── globals.css
│   │   └── tokens.css
│   ├── test/
│   │   └── setup.ts
│   ├── root.tsx
│   └── routes.ts
├── .github/
│   └── workflows/
│       └── ci.yml
├── docs/
├── public/
│   ├── favicon/
│   ├── images/
│   │   ├── gallery/
│   │   ├── menu/
│   │   └── social/
│   ├── robots.txt
│   └── sitemap.xml
├── package.json
├── react-router.config.ts
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

Esta é a árvore-alvo; a Fase 03 criou apenas o que a fundação usa. O CSS global e os tokens estão juntos em `app/styles/app.css` enquanto o arquivo for pequeno. `vercel.json` só será criado se headers ou regras não puderem ser configurados de outra forma. Pastas só devem existir quando tiverem um arquivo real; testes ficam junto do código como `*.test.ts(x)` e `app/test` contém apenas configuração compartilhada.

## Modelo de dados proposto

```ts
type MenuCategory =
  "entradas" | "massas" | "principais" | "acompanhamentos" | "sobremesas" | "bebidas";

type MenuTag = "sem-carne" | "sem-origem-animal";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: MenuCategory;
  priceInCents: number;
  ingredients: string[];
  tags?: MenuTag[];
  photoId?: PhotoId;
}
```

Valores monetários usam centavos inteiros e são formatados como BRL em `pt-BR`. O cardápio-base de 24 itens está em [content.md](content.md). Tags são opcionais e demonstrativas (P-009). Textos alternativos das fotografias ficam em `app/content/photos.ts`, e os destaques da página inicial são escolhidos por ID em `app/content/menu.ts`.

## Estado e URL

- A URL é a fonte serializada de busca e filtros; a lista resultante é derivada localmente.
- Parâmetros: `q` e `categoria`. Valores vazios ou padrão são removidos.
- Atualizações usam `URLSearchParams`; histórico deve ser útil sem criar uma entrada por tecla, usando `replace` durante digitação e `push` em mudanças deliberadas quando os testes confirmarem o comportamento.
- Menu móvel, modal e formulário usam estado efêmero.
- Não adotar Redux, Zustand, Context global genérico ou biblioteca de formulários sem evidência de necessidade.

## Imagens e carregamento

- Gerar AVIF e WebP com fallback quando necessário, em larguras adequadas ao layout.
- Usar `srcset`/`sizes`, dimensões explícitas e `loading="lazy"` fora da dobra.
- A imagem que determina LCP deve ter prioridade e não deve ser lazy-loaded.
- Não buscar imagens diretamente de bancos externos em produção; armazenar cópias permitidas e documentadas.
- Fontes locais são preferíveis para estabilidade e privacidade, desde que a licença permita self-hosting.

## Renderização, rotas e deploy

### Alternativas avaliadas

| Alternativa                                             | Vantagens                                                         | Custos/riscos                                                                              | Avaliação                                |
| ------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ---------------------------------------- |
| SPA declarativa com rewrite                             | Configuração mínima e modelo conhecido                            | HTML inicial genérico, metadados dependentes de JS e soft 404 em URLs desconhecidas        | Não recomendada para este case editorial |
| Script próprio com `renderToString` no Vite             | Controle total e nenhuma camada de framework adicional            | Duplica mapa de rotas/metadados e cria manutenção de build/404                             | Desproporcional                          |
| Plugin SSG de terceiro                                  | Pode preservar API declarativa                                    | Dependência e ciclo de manutenção adicionais para uma capacidade já disponível no roteador | Não recomendado inicialmente             |
| React Router Framework Mode, `ssr: false` e `prerender` | Integra rotas, metadados e HTML estático; sem servidor em runtime | Adota convenções e pacote de build do React Router; exige validar output na Vercel         | **Adotado em P-004**                     |
| Framework full-stack/SSR                                | SEO e status dinâmicos completos                                  | Servidor e complexidade contrários ao escopo                                               | Rejeitado para o MVP                     |

### Recomendação

Usar React Router em Framework Mode com Vite, `ssr: false` e prerender explícito de `/`, `/historia`, `/cardapio`, `/galeria`, `/reservas` e `/contato`. Isso gera documentos HTML estáticos e permite hidratação/navegação cliente sem backend. Reservas e contato podem ser prerenderizadas mesmo com `noindex`, pois HTML inicial e navegação direta continuam úteis.

Metadados devem vir do contrato de cada rota durante o build, não de mutação tardia de `document.head`. O conteúdo é local, portanto loaders de servidor e actions não são necessários.

### Navegação direta

- Cada rota conhecida deve produzir arquivo HTML próprio no diretório estático.
- A Vercel aponta para a saída cliente do build.
- Não configurar rewrite catch-all para o fallback SPA, pois ele transformaria URLs inválidas em resposta 200.
- Acessos diretos e reloads em todas as seis rotas devem retornar 200 e o HTML/metadados da própria rota antes do JavaScript.
- Navegação pelo React Router hidrata e preserva busca/filtros na query string.

### Caminho base

`BASE_PATH` define a pasta do endereço em que o site é publicado. Sem ela, o build usa a raiz, como na Vercel. No GitHub Pages, o job `publish` de `.github/workflows/ci.yml` usa o nome do repositório, e o `buildEnd` move as páginas para a raiz de `build/client`. O 404 real e as rotas diretas foram confirmados nesse host em 23/12/2026.

### 404 real

- O build precisa conter `404.html` na raiz da saída, compartilhando conteúdo e estilos com `NotFoundView`.
- Na Vercel, um arquivo estático `404.html` é servido para caminhos não encontrados com status HTTP 404, desde que um rewrite catch-all não intercepte a requisição.
- A rota catch-all do React Router cobre navegação interna para URL desconhecida; o documento estático cobre a primeira requisição.
- O `buildEnd` de `react-router.config.ts` prerenderiza a rota técnica `/__not-found`, copia o resultado para `404.html` e remove essa rota e o fallback SPA da saída.

### Resultado do spike

Executado localmente em 22/12/2026, com o build de produção servido por `npm run start:static`:

- As seis rotas geram HTML próprio, com título próprio, e respondem 200.
- `/cardapio?q=risotto` responde 200.
- URLs desconhecidas, inclusive aninhadas, respondem 404 com o conteúdo de `404.html`.
- O fallback SPA não permanece na saída.

Ainda dependem de um deploy de preview na Vercel: status 200/404 reais, tratamento de barra final, headers e cache.

O HTML gerado contém scripts inline do React Router. A CSP candidata em [security.md](security.md) precisa considerá-los antes da publicação.

### Roteiro original do spike

1. Gerar apenas home, uma rota interna e `404.html`.
2. Inspecionar a saída estática e o HTML sem JavaScript.
3. Publicar preview temporário na Vercel somente quando a fase autorizar deploy.
4. Confirmar `200` para rota conhecida e `404` para rota aleatória com `curl -I`.
5. Confirmar que o fallback SPA não mascara a 404.
6. Se o resultado falhar ou exigir adaptação desproporcional, reabrir P-004 antes de implementar todas as páginas.

## Tratamento de erros

- Dados locais devem ser validados durante desenvolvimento/build; falhas mostram estado seguro e falham no CI quando possível.
- Erros de renderização inesperados podem ter um boundary no nível do app, se o risco justificar.
- Não enviar erros com conteúdo de formulário a serviços externos.
- A 404 é parte do roteamento, não um substituto para falhas de dados.

## Critérios arquiteturais de pronto

- Não há requisição de aplicação para reserva, cardápio ou contato.
- Dependências aprovadas têm propósito documentado e não duplicam recursos nativos.
- Uma alteração de preço ou descrição ocorre em um único módulo de dados.
- Rotas podem ser carregadas separadamente se a medição indicar ganho real.
- Build estático produz HTML individual para as seis rotas e `404.html` sem servidor em runtime.
- Navegação direta retorna 200 nas rotas conhecidas e 404 em uma URL desconhecida.
