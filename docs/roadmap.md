# Roadmap

Fases pequenas, demonstráveis e dependentes de aprovação. Cada fase termina com uma evidência verificável; nenhuma fase autoriza automaticamente a seguinte.

## Fase 01 — Descoberta e documentação

**Estado:** concluída e revisada em 22/12/2026.

**Entregas**

- Visão, requisitos, arquitetura, design, testes, segurança, SEO e ativos documentados.
- Referências catalogadas com limites de uso.
- Decisões propostas separadas das aprovadas.

**Saída validável**

- `git diff --check` sem erros.
- Links internos e lista de arquivos revisados.
- Aprovação explícita recebida para avançar à Fase 02.

## Fase 02 — Decisões, conteúdo-base e planejamento visual

**Estado:** concluída em 22/12/2026; slogan, história e cardápio aprovados provisoriamente.

**Objetivo:** remover ambiguidades antes de gerar código.

**Entregas**

- Consolidar as decisões autorizadas nos IDs existentes.
- Definir essência, slogan proposto, história, microcopy e cardápio de 24 itens.
- Verificar licenças de Cormorant Garamond e Inter.
- Planejar 20 necessidades fotográficas e a política de ativos.
- Definir wireframes desktop/mobile, jornadas e componentes reutilizáveis.
- Avaliar prerender, metadados, navegação direta e 404 real na Vercel.

**Saída validável**

- [content.md](content.md), [wireframes.md](wireframes.md), [components.md](components.md) e [photography.md](photography.md) revisados.
- P-004, P-009, P-014 a P-018 e P-022 aprovadas, rejeitadas ou adiadas explicitamente.
- Slogan, história, 24 itens e faixas de preço aprovados ou devolvidos com ajustes objetivos.
- Wireframes cobrem sete experiências, estados vazio/erro, modal e fluxo de reserva.
- Aprovação explícita para iniciar a Fase 03.

## Fase 03 — Fundação técnica

**Estado:** concluída e aprovada em 22/12/2026.

**Objetivo:** criar o mínimo executável após aprovação.

**Entregas**

- Inicializar Vite com React, TypeScript e integração do React Router aprovada em P-004.
- Configurar Tailwind, ESLint, Prettier, Vitest, React Testing Library e scripts.
- Implementar tokens, estilos globais, layout, rotas, 404 e skip link.
- Executar o spike de prerender e `404.html` antes das páginas completas.
- Configurar CI sem deploy (P-015).

**Saída validável**

- Todas as rotas exibem um esqueleto sem conteúdo final.
- Navegação desktop/mobile funciona por teclado.
- Os critérios específicos da seção “Fundação técnica” em [requirements.md](requirements.md) são atendidos.
- Lint, formatação, tipos, teste inicial e build passam localmente; no CI se aprovado.

## Fase 04 — Conteúdo institucional

**Estado:** páginas implementadas em 22/12/2026. As fotografias foram aprovadas, otimizadas e integradas em 23/12/2026 na branch `feature/photography`.

Além do escopo original, esta fase entregou o visual da 404 e a página `/politicas` (D-009). Os 24 itens do cardápio estão em `app/content/menu.ts`, pois a página inicial usa os destaques da mesma fonte. Os ativos fotográficos e seus derivados estão registrados em [assets.md](assets.md).

**Objetivo:** entregar início, história e contato com identidade própria.

**Entregas**

- Home responsiva com avisos demonstrativos.
- História original e página de contato não enganosa.
- Componentes editoriais, tipografia licenciada e imagens iniciais otimizadas.
- Metadados básicos por rota.

**Saída validável**

- Três rotas aprovadas em 320 px, tablet, desktop, teclado e 200% de zoom.
- Nenhuma alegação comercial real ou ativo sem registro.

## Fase 05 — Cardápio digital

**Estado:** implementada e validada localmente em 22/12/2026. As fotografias dos oito itens ilustrados foram integradas em 23/12/2026; a revisão editorial do conteúdo continua provisória conforme P-018.

**Objetivo:** entregar descoberta de pratos sem backend.

**Entregas**

- Modelo e conjunto de dados local revisado.
- Categorias, busca, filtros, estado vazio e limpeza.
- Detalhes de prato em modal acessível.
- Busca e filtros sincronizados com a URL.
- Testes unitários e de integração dos fluxos.

**Saída validável**

- RF-04 a RF-06 aprovados.
- Busca com acentos, combinações de filtro e teclado verificadas.
- Tags alimentares e avisos revisados.

## Fase 06 — Galeria e reserva demonstrativa

**Estado:** integrada à `main` em 22/12/2026. Os textos foram revisados depois por D-010 e D-011, e o visual do site por D-012. Fotografias, textos alternativos e recortes responsivos foram integrados e verificados em 23/12/2026.

**Objetivo:** completar as tarefas visuais e interativas.

**Entregas**

- Galeria responsiva com imagens licenciadas e alternativas adequadas.
- Formulário sem dados de contato, validação local e confirmação simulada.
- Ausência de persistência e envio comprovada por teste.

**Saída validável**

- RF-07 e RF-08 aprovados.
- Rede, cookies, session/local storage inspecionados durante o fluxo.
- Orçamento de imagens atendido nas rotas mais pesadas.

## Fase 07 — Qualidade, SEO e hardening

**Estado:** implementada em 22/12/2026 na branch `feature/seo-security-performance`. Em 23/12/2026, o orçamento fotográfico foi atendido e a F-19 passou a ser a imagem social. O LCP local ficou dentro da meta na primeira medição, mas oscilou na repetição (ver [testing.md](testing.md)). No site publicado, o Lighthouse atendeu às metas. Permanecem a validação do cartão social e os testes em Firefox e Safari.

**Objetivo:** preparar um release público responsável.

**Entregas**

- Auditoria WCAG manual e automatizada.
- Otimização de bundle, imagens e fontes.
- Estratégia SPA/prerender executada e validada.
- Metadados, cartões sociais, sitemap, robots e 404 finalizados.
- Headers de segurança, política de terceiros e revisão de dependências.
- Testes cross-browser e de navegação direta.

**Saída validável**

- RNF-01 a RNF-07 atendidos ou desvios documentados.
- Evidências de release de [testing.md](testing.md) completas.
- Auditoria final de ativos e transparência.

## Fase 08 — Preview e publicação

**Estado:** em 23/12/2026 o site foi publicado no GitHub Pages, em `https://otavio1123.github.io/casa-bellora/`, sem indexação (D-015). Rotas diretas e 404 conferidas. No mesmo dia, a Vercel passou a ser a produção, em `https://casa-bellora.vercel.app/` (D-017), com rotas, 404, cabeçalhos e cache conferidos. A indexação de quatro páginas foi aprovada em D-018. Permanecem o Search Console e a validação do cartão social nas plataformas.

**Objetivo:** validar o artefato hospedado antes de promovê-lo.

**Entregas**

- Configurar provedor aprovado, domínio/URL e rewrites.
- Publicar preview, executar smoke tests e conferir cartões sociais.
- Aprovar publicação de produção.

**Saída validável**

- Rotas diretas, reload, 404, headers e cache funcionam no host.
- Nenhuma integração ou coleta inesperada aparece no painel de rede.
- URL pública deixa explícito que é um projeto conceitual de portfólio.

## Futuro, fora do MVP

Só considerar após o MVP e nova decisão:

- segundo idioma;
- temas sazonais de cardápio;
- CMS;
- analytics estritamente necessário e com privacidade avaliada;
- transições mais elaboradas;
- testes visuais automatizados.

Backend, reserva real, pagamento, delivery, autenticação e cadastro comercial continuam fora do escopo, não apenas adiados.
