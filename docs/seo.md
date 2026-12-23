# SEO e compartilhamento social

SEO aqui serve para apresentar corretamente um case de portfólio, não para posicionar um restaurante inexistente. A indexação deve evitar qualquer impressão de negócio local real.

## Princípios

- Identificar “projeto conceitual”, “restaurante fictício” ou equivalente no título/descrição da home e no conteúdo visível.
- Não usar `LocalBusiness`, `Restaurant`, avaliações, coordenadas, horários comerciais, faixa de preço ou endereço em dados estruturados.
- Não competir por buscas locais nem publicar páginas que simulem bairros, unidades ou reservas reais.
- Escrever metadados únicos, úteis e coerentes com a página.
- Gerar HTML significativo no build para cada rota conhecida; a integração foi aprovada em P-004 e validada localmente.

## Mapa de indexação proposto

| Rota        | Indexação                 | Foco                                 | Observação                                  |
| ----------- | ------------------------- | ------------------------------------ | ------------------------------------------- |
| `/`         | `index,follow`            | Case conceitual Casa Bellora         | Explicitar natureza fictícia                |
| `/historia` | `index,follow`            | Narrativa e direção de marca         | Marcar história como criada para o projeto  |
| `/cardapio` | `index,follow`            | Demonstração de cardápio digital     | Preços e pratos demonstrativos              |
| `/galeria`  | `index,follow`            | Direção visual e ambiente conceitual | Créditos/licenças quando exigidos           |
| `/reservas` | `noindex,follow` proposto | Demonstração do formulário           | Evitar resultado que pareça reserva real    |
| `/contato`  | `noindex,follow` proposto | Explicação do case                   | Sem dados comerciais reais                  |
| 404         | `noindex,nofollow`        | Recuperação                          | Status HTTP real depende do host/estratégia |

Indexar cardápio e galeria é uma proposta; se o site for apresentado apenas como demo privada, todo o projeto pode receber `noindex`. A decisão deve acompanhar o ambiente e a URL final.

## Implementação

- Títulos, descrições e indexação de cada página ficam em `app/content/seo.ts`.
- `VITE_SITE_URL` define o endereço de produção e precisa começar com `https://`. Na Vercel, configurar somente no ambiente Production.
- Sem essa variável, todas as páginas recebem `noindex, nofollow`, o `robots.txt` bloqueia buscadores e não há sitemap, canonical nem imagem social.
- Com a variável, o build gera `robots.txt`, `sitemap.xml` e endereços absolutos, seguindo o mapa proposto acima. A produção usa `https://casa-bellora.vercel.app` (D-017 e D-018).
- `public/social.jpg` (F-19) é usada em todas as páginas.
- A página inicial inclui JSON-LD do tipo `WebSite`, com autoria, criado em `app/content/structured-data.ts`. Ele descreve o projeto e não usa tipos de negócio.

## Metadados por rota

Cada página deve definir:

- `<title>` único, idealmente até cerca de 60 caracteres sem tratar o limite como garantia.
- `meta name="description"` original e concisa.
- `link rel="canonical"` absoluto do ambiente de produção.
- `meta name="robots"` conforme a tabela.
- Open Graph: `og:title`, `og:description`, `og:type`, `og:url`, `og:image`, dimensões e texto alternativo.
- X/Twitter: `twitter:card`, título, descrição e imagem; não inventar perfil.
- `lang="pt-BR"`, charset e viewport.

Não usar `keywords` meta, textos escondidos ou repetição artificial de termos.

## Metadados individuais propostos

| Rota         | Título preliminar                    | Descrição preliminar                                                                                                  | Imagem social                     |
| ------------ | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `/`          | Casa Bellora — Ristorante Italiano   | Cozinha italiana contemporânea, massas abertas à mão e mesa sem pressa. Site de portfólio de um restaurante fictício. | F-19 principal                    |
| `/historia`  | Nossa história — Casa Bellora        | Conheça a casa italiana construída ao redor do tempo, da matéria e da mesa.                                           | Derivação de F-05                 |
| `/cardapio`  | Cardápio — Casa Bellora              | Entradas, massas, pratos principais, sobremesas e bebidas da cozinha italiana da Casa Bellora.                        | Derivação de F-10                 |
| `/galeria`   | Galeria — Casa Bellora               | Um ensaio visual sobre ambiente, preparo e gastronomia italiana contemporânea.                                        | Derivação de F-03                 |
| `/reservas`  | Reservas — Casa Bellora              | Escolha data, horário e número de pessoas. Demonstração de portfólio, sem reserva real.                               | F-19 sem chamada comercial        |
| `/contato`   | Contato — Casa Bellora               | Conheça o projeto Casa Bellora e fale com quem desenvolveu o site.                                                    | F-19 sem chamada comercial        |
| `/politicas` | Privacidade e termos — Casa Bellora  | Como o site da Casa Bellora trata privacidade, reservas e uso do conteúdo.                                            | Sem imagem específica             |
| 404          | Página não encontrada — Casa Bellora | A página procurada não existe no site da Casa Bellora.                                                                | Sem Open Graph específico ou F-20 |

Descrições finais dependem da aprovação de P-018. Canonical depende do domínio de P-019. Reserva, contato e 404 seguem a política de indexação proposta, independentemente de terem HTML prerenderizado.

## Compartilhamento social

- Criar imagem própria de 1200 × 630 px, usando apenas logotipo, tipografia e fotografia licenciados.
- Manter texto em área segura e contraste suficiente.
- Não incluir endereço, telefone, selo, avaliação ou chamada “reserve agora”.
- Usar linguagem como “conceito digital para restaurante italiano”.
- Validar cartões nos depuradores das plataformas após o preview público.

Metatags devem existir no HTML gerado para cada rota, antes da hidratação. Alterações somente por JavaScript não atendem ao critério de aceite.

## Conteúdo técnico

### `robots.txt`

- Em preview: bloquear indexação ou usar headers `X-Robots-Tag: noindex` quando suportado.
- Em produção: permitir apenas rotas aprovadas; referenciar sitemap absoluto.
- Não usar `robots.txt` para proteger conteúdo sensível — o projeto não deve conter conteúdo sensível.

### `sitemap.xml`

- Incluir apenas URLs canônicas indexáveis.
- Excluir 404, reserva e contato se permanecerem `noindex`.
- Atualizar `lastmod` somente quando o conteúdo mudar; não fabricar frequência/prioridade.

### Ícones e manifesto

- Favicon próprio em formatos/tamanhos necessários.
- `site.webmanifest` pode definir nome, cores e ícones, sem prometer funcionalidade PWA offline se ela não existir.
- `theme-color` deve acompanhar superfícies e ser testado nos temas do navegador.

## Dados estruturados

Recomendação inicial: não emitir schema de restaurante. Opções seguras, após validação:

- `WebSite` descrevendo o site conceitual.
- `CreativeWork` ou `SoftwareApplication` apenas se representar honestamente o case e seus recursos.
- `BreadcrumbList` nas páginas internas, se breadcrumbs visíveis existirem.

Dados estruturados devem corresponder ao conteúdo visível. Não usar `Review`, `AggregateRating`, `Menu`, `Offer`, `PostalAddress` ou `OpeningHoursSpecification` para Casa Bellora.

## Imagens e semântica

- Nomes de arquivo descritivos, sem keyword stuffing.
- `alt` explica propósito e conteúdo no contexto; não repete legenda nem começa com “imagem de”.
- `figure`/`figcaption` quando crédito ou legenda fizer parte do conteúdo.
- Largura/altura e variantes responsivas ajudam experiência e Core Web Vitals.
- Uma página não deve depender de texto incorporado na imagem.

## Estratégia recomendada de prerender e status HTTP

Decisão P-004: React Router Framework Mode com `ssr: false` e prerender explícito das seis rotas. A documentação oficial informa que esse modo gera HTML estático no build e pode produzir fallback SPA; para Casa Bellora, o fallback não deve receber um rewrite catch-all na Vercel, pois isso mascararia URLs inválidas com HTTP 200.

Plano de hospedagem:

1. Servir o diretório cliente estático produzido pelo build.
2. Garantir um HTML físico para cada rota conhecida e metadados específicos no documento.
3. Gerar `404.html` na raiz da saída com a mesma apresentação da catch-all do React Router.
4. Não reescrever todo caminho desconhecido para `index.html` ou `__spa-fallback.html`.
5. Deixar a Vercel servir `404.html` com HTTP 404 quando nenhum arquivo/rota corresponder.
6. Usar a catch-all do roteador somente para navegação cliente a um caminho desconhecido.

Critérios de validação:

- `curl -I /historia` e as demais rotas conhecidas retornam 200.
- `curl -I /rota-inexistente` retorna 404.
- HTML obtido sem executar JavaScript contém H1, título, descrição, canonical e robots corretos.
- Query string do cardápio não cria canonical diferente; canonical aponta para `/cardapio` sem parâmetros.
- A 404 contém `noindex` e não aparece no sitemap.

Se a geração compartilhada de `404.html` não for viável sem duplicação relevante, realizar um pequeno passo de build próprio ou reavaliar P-004. Não adotar SSR ou função serverless apenas para a 404.

Referências técnicas consultadas em 22/12/2026:

- [Pre-rendering — React Router](https://reactrouter.com/how-to/pre-rendering)
- [Custom 404 Pages — Vercel](https://vercel.com/docs/routing/custom-404-pages)

## Checklist de lançamento

- Canonical aponta apenas para produção, nunca preview.
- Preview e branches não são indexáveis.
- Todos os títulos/descrições são únicos e mencionam a natureza conceitual quando necessário.
- Rotas `noindex` não aparecem no sitemap.
- Imagem social é original/licenciada e retorna 200 com URL absoluta.
- Não há schema ou metadados de negócio local.
- Sitemap e robots estão acessíveis e coerentes.
- 404 não é indexável e oferece recuperação.
- Links internos não estão quebrados.
- Cartões sociais foram validados no ambiente hospedado.
