# Registro de decisões

Este documento diferencia instruções já aprovadas pelo briefing de recomendações que ainda exigem confirmação. Uma proposta não deve ser implementada como se estivesse aprovada.

## Status

- **Aprovada:** definida explicitamente no briefing ou confirmada depois pelo responsável.
- **Proposta:** recomendação atual, ainda aberta a revisão.
- **Pendente:** exige escolha ou informação antes do marco indicado.
- **Rejeitada:** avaliada e deliberadamente não adotada.
- **Substituída:** decisão histórica trocada por outra, com referência.

## Decisões aprovadas

| ID    | Decisão                                                                                | Motivo/impacto                                                                                                                                                                                                                                                                                                 |
| ----- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D-001 | Casa Bellora é fictícia e deve ser identificada como tal                               | Evita engano e define o tom de todo o conteúdo                                                                                                                                                                                                                                                                 |
| D-002 | MVP exclusivamente frontend                                                            | Proíbe backend, banco de dados e integrações transacionais                                                                                                                                                                                                                                                     |
| D-003 | Não haverá autenticação, pagamentos, delivery ou reserva real                          | Mantém escopo e reduz risco de dados                                                                                                                                                                                                                                                                           |
| D-004 | Haverá sete experiências: início, história, cardápio, galeria, reservas, contato e 404 | Define mapa inicial de rotas                                                                                                                                                                                                                                                                                   |
| D-005 | Referências serão usadas apenas para inspiração e estudo                               | Exige identidade própria e verificação de licenças                                                                                                                                                                                                                                                             |
| D-006 | Acessibilidade, teclado e movimento reduzido fazem parte do escopo                     | São critérios de pronto, não melhoria opcional                                                                                                                                                                                                                                                                 |
| D-007 | Nenhuma implementação começa antes da aprovação desta fase                             | O repositório permanece apenas documental neste marco                                                                                                                                                                                                                                                          |
| D-008 | Não coletar dados pessoais reais nem criar presença comercial enganosa                 | Orienta formulário, contato, SEO e conteúdo                                                                                                                                                                                                                                                                    |
| D-009 | Página de privacidade e termos em `/politicas`                                         | Pedida pelo responsável em 22/12/2026; é a sétima página de conteúdo e segue `noindex` até P-020                                                                                                                                                                                                               |
| D-010 | Linguagem realista, com aviso discreto de portfólio                                    | Pedida pelo responsável em 22/12/2026. Substitui a faixa superior e os avisos repetidos. O aviso permanece no rodapé, junto ao botão e na confirmação da reserva, no contato e nas políticas. D-001 continua válida                                                                                            |
| D-011 | Crédito “Feito por Otávio Ribeiro” e LinkedIn no rodapé e no contato                   | URL fornecida pelo responsável em 22/12/2026; resolve P-021                                                                                                                                                                                                                                                    |
| D-012 | Revisão visual do site, com o arco como motivo de marca                                | Aprovada pelo responsável em 22/12/2026. Página inicial: abertura escura, prato principal em destaque, prévia do cardápio e manifesto em faixa escura. Páginas internas: topo verde-oliva e movimento discreto. O nome em letras grandes no rodapé foi testado e recusado. Sem novas dependências              |
| D-013 | SEO, segurança e velocidade no build                                                   | Pedido pelo responsável em 22/12/2026. Sem `VITE_SITE_URL`, todas as páginas ficam `noindex`. A CSP é gerada por página, com hash dos scripts inline. A imagem social é a F-19, aprovada em 23/12/2026. O endereço (P-019) e a indexação (P-020) continuam pendentes                                           |
| D-014 | Categorias do cardápio em português e em uma só linha                                  | Pedido pelo responsável em 23/12/2026, para um cardápio mais comercial. Saem os filtros de ingredientes; a informação continua nos detalhes do prato. Os nomes dos pratos seguem em italiano                                                                                                                   |
| D-015 | Publicação no GitHub Pages, automática a cada merge na `main`                          | Pedida pelo responsável em 23/12/2026, para ver e mostrar o site. O job só publica se todas as verificações passarem. Complementa P-005 e altera P-015. O site segue `noindex`, pois P-019 e P-020 continuam pendentes. O GitHub Pages não aplica os headers de `vercel.json`; a CSP por `meta` continua ativa |
| D-016 | Conferência com o manual de landing pages do responsável                               | Pedida em 23/12/2026. Corrigidos: áreas de toque do rodapé, largura de leitura das políticas, JSON-LD, guia de publicação e Dependabot. Exceção mantida: títulos maiores que a faixa sugerida, por fazerem parte de D-012                                                                                      |
| D-017 | Vercel como hospedagem de produção, em `https://casa-bellora.vercel.app/`              | Escolhida pelo responsável em 23/12/2026; resolve P-019 e confirma P-004 e P-005. O GitHub Pages permanece como cópia sem indexação.                                                                                                                                                                           |
| D-018 | Indexação de `/`, `/historia`, `/cardapio` e `/galeria` em produção                    | Aprovada pelo responsável em 23/12/2026; resolve P-020. `VITE_SITE_URL` é configurada na Vercel, somente em Production. Reservas, contato, políticas e 404 seguem `noindex`                                                                                                                                    |

### Consolidação autorizada em 22/12/2026

Os IDs originais foram preservados. Quando uma autorização cobriu apenas parte de uma decisão anterior, a parte restante foi movida para uma pendência própria.

| ID    | Decisão aprovada                                             | Observação                                                                      |
| ----- | ------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| D-101 | React + TypeScript estrito + Vite                            | Base técnica autorizada; versões fixadas no `package.json`                      |
| D-102 | React Router                                                 | Modo de renderização definido em P-004                                          |
| D-105 | Vitest + React Testing Library                               | axe automatizado aprovado em P-017                                              |
| D-106 | ESLint                                                       | O trecho anterior sobre GitHub Actions foi separado em P-015                    |
| D-107 | Animações iniciais em CSS, sem Motion                        | Motion não integra o MVP inicial                                                |
| P-001 | Tailwind CSS com design system próprio                       | Tokens semânticos e identidade própria; não usar defaults como identidade final |
| P-002 | Cormorant Garamond para títulos e Inter para interface/corpo | SIL OFL 1.1; arquivos e licenças em `app/assets/fonts`                          |
| P-003 | Fotografias próprias, geradas por IA ou licenciadas          | Política de origem aprovada; seleção de cada ativo permanece em P-016           |
| P-005 | Vercel como hospedagem prevista                              | Configuração e preview só serão feitos após implementação                       |
| P-006 | Português brasileiro e preços em BRL                         | Formatação via `pt-BR`/`BRL`                                                    |
| P-007 | Busca e filtros refletidos na URL                            | Usar query string com valores normalizados                                      |
| P-008 | Detalhes de pratos em modal acessível                        | Não codificar o modal na URL no MVP                                             |
| P-010 | Lucide React                                                 | Importação individual e ícones acompanhados por texto acessível                 |
| P-011 | Prettier                                                     | Configuração deve conviver sem conflito com ESLint                              |
| P-012 | Nenhuma licença própria do repositório por enquanto          | Não criar `LICENSE`; ausência de permissão continua explícita no README         |
| P-013 | Sem analytics no MVP                                         | Não instalar SDK nem coletar métricas de visitante                              |

### Autorizações da Fase 03 em 22/12/2026

Aprovadas pelo responsável do projeto no início da fundação técnica.

| ID    | Decisão aprovada                                                     | Observação                                                                                                                                                                         |
| ----- | -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P-004 | React Router Framework Mode, `ssr: false` e prerender das seis rotas | Condição cumprida: o spike passou localmente; falta confirmar em um deploy real na Vercel                                                                                          |
| P-009 | Ingredientes e atributos alimentares demonstrativos                  | Atributos usados: “Sem carne ou peixe” e “Sem ingredientes animais”, atribuídos somente pela lista de ingredientes. Sem garantias sobre alergênicos, glúten ou segurança alimentar |
| P-014 | Página Contato sobre o projeto                                       | Nenhum canal de contato do restaurante; o único contato é o LinkedIn do autor (D-011)                                                                                              |
| P-015 | GitHub Actions para integração contínua                              | Sem segredos; permissões somente de leitura, exceto no job de publicação (D-015)                                                                                                   |
| P-016 | Priorizar fotografias geradas por IA                                 | F-01 a F-20 foram aprovadas e integradas em 23/12/2026; origem e derivados estão registrados em [assets.md](assets.md).                                                            |
| P-017 | axe nos testes automatizados                                         | Complementa, mas não substitui, a revisão manual                                                                                                                                   |
| P-018 | Slogan, história e cardápio-base                                     | Aprovação provisória, sujeita à revisão editorial                                                                                                                                  |
| P-022 | `user-event` e `jest-dom`                                            | Auxiliares do React Testing Library                                                                                                                                                |
| D-103 | Conteúdo e cardápio em módulos locais tipados                        | Dados separados do JSX                                                                                                                                                             |
| D-104 | Validação local da reserva, sem biblioteca inicial                   | Reavaliar somente se a complexidade crescer                                                                                                                                        |
| D-108 | Sem biblioteca de estado global                                      | Reavaliar somente com necessidade comprovada                                                                                                                                       |
| D-109 | Ativos locais e fontes self-hosted licenciadas                       | Exige inventário de origem e licença                                                                                                                                               |
| D-110 | WCAG 2.2 AA como alvo                                                | Exige teste automatizado e manual                                                                                                                                                  |

## Decisões pendentes

| ID  | Pergunta | Opções/critério | Bloqueia |
| --- | -------- | --------------- | -------- |

As demais pendências foram resolvidas nas autorizações da Fase 03, registradas acima. P-021 foi resolvida por D-011, P-019 por D-017 e P-020 por D-018.

## Tecnologias não recomendadas no início

| Item                        | Status                                            | Motivo                                             |
| --------------------------- | ------------------------------------------------- | -------------------------------------------------- |
| Motion                      | Rejeitada para a fundação; pode ser reconsiderada | CSS atende às animações discretas previstas        |
| Redux/Zustand               | Rejeitada no MVP                                  | Não existe estado global complexo                  |
| Biblioteca de formulário    | Rejeitada no MVP inicial                          | Campos e regras são poucos                         |
| CMS/headless CMS            | Rejeitado no MVP                                  | Conteúdo local é suficiente                        |
| Backend/serverless function | Rejeitado pelo escopo                             | Contraria a natureza demonstrativa e aumenta risco |
| SDK de mapas/reservas       | Rejeitado pelo escopo                             | Pode sugerir operação real e adiciona terceiros    |

## Como atualizar

Ao aprovar ou rejeitar uma proposta, registrar data, responsável e breve justificativa na linha correspondente ou em uma nota abaixo. Se uma decisão mudar, preservar o histórico como “Substituída” e apontar para o novo ID. As escolhas bloqueadoras de uma fase devem estar aprovadas antes de iniciar essa fase no [roadmap](roadmap.md).
