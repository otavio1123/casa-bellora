# Registro de decisões

Este documento diferencia instruções já aprovadas pelo briefing de recomendações que ainda exigem confirmação. Uma proposta não deve ser implementada como se estivesse aprovada.

## Status

- **Aprovada:** definida explicitamente no briefing ou confirmada depois pelo responsável.
- **Proposta:** recomendação atual, ainda aberta a revisão.
- **Pendente:** exige escolha ou informação antes do marco indicado.
- **Rejeitada:** avaliada e deliberadamente não adotada.
- **Substituída:** decisão histórica trocada por outra, com referência.

## Decisões aprovadas

| ID | Decisão | Motivo/impacto |
| --- | --- | --- |
| D-001 | Casa Bellora é fictícia e deve ser identificada como tal | Evita engano e define o tom de todo o conteúdo |
| D-002 | MVP exclusivamente frontend | Proíbe backend, banco de dados e integrações transacionais |
| D-003 | Não haverá autenticação, pagamentos, delivery ou reserva real | Mantém escopo e reduz risco de dados |
| D-004 | Haverá sete experiências: início, história, cardápio, galeria, reservas, contato e 404 | Define mapa inicial de rotas |
| D-005 | Referências serão usadas apenas para inspiração e estudo | Exige identidade própria e verificação de licenças |
| D-006 | Acessibilidade, teclado e movimento reduzido fazem parte do escopo | São critérios de pronto, não melhoria opcional |
| D-007 | Nenhuma implementação começa antes da aprovação desta fase | O repositório permanece apenas documental neste marco |
| D-008 | Não coletar dados pessoais reais nem criar presença comercial enganosa | Orienta formulário, contato, SEO e conteúdo |

### Consolidação autorizada em 22/12/2026

Os IDs originais foram preservados. Quando uma autorização cobriu apenas parte de uma decisão anterior, a parte restante foi movida para uma pendência própria.

| ID | Decisão aprovada | Observação |
| --- | --- | --- |
| D-101 | React + TypeScript estrito + Vite | Base técnica autorizada; versões serão fixadas somente na fundação |
| D-102 | React Router | Modo de renderização continua em P-004 |
| D-105 | Vitest + React Testing Library | A inclusão de axe automatizado permanece em P-017 |
| D-106 | ESLint | O trecho anterior sobre GitHub Actions foi separado em P-015 |
| D-107 | Animações iniciais em CSS, sem Motion | Motion não integra o MVP inicial |
| P-001 | Tailwind CSS com design system próprio | Tokens semânticos e identidade própria; não usar defaults como identidade final |
| P-002 | Cormorant Garamond para títulos e Inter para interface/corpo | Licenças oficiais verificadas como SIL OFL 1.1; arquivos e notices ainda serão adicionados na implementação |
| P-003 | Fotografias próprias, geradas por IA ou licenciadas | Política de origem aprovada; seleção de cada ativo permanece em P-016 |
| P-005 | Vercel como hospedagem prevista | Configuração e preview só serão feitos após implementação |
| P-006 | Português brasileiro e preços em BRL | Formatação via `pt-BR`/`BRL` |
| P-007 | Busca e filtros refletidos na URL | Usar query string com valores normalizados |
| P-008 | Detalhes de pratos em modal acessível | Não codificar o modal na URL no MVP |
| P-010 | Lucide React | Importação individual e ícones acompanhados por texto acessível |
| P-011 | Prettier | Configuração deve conviver sem conflito com ESLint |
| P-012 | Nenhuma licença própria do repositório por enquanto | Não criar `LICENSE`; ausência de permissão continua explícita no README |
| P-013 | Sem analytics no MVP | Não instalar SDK nem coletar métricas de visitante |

## Propostas ainda recomendadas

| ID | Proposta | Justificativa | Consequência se aprovada |
| --- | --- | --- | --- |
| D-103 | Conteúdo e cardápio em módulos locais tipados | Sem backend; edição simples e versionada | Dados separados do JSX |
| D-104 | Validação de reserva manual com recursos nativos, sem biblioteca inicial | Formulário curto e demonstrativo | Menos dependências; reavaliar se complexidade crescer |
| D-108 | Sem biblioteca de estado global | Estado é local e pequeno | Reavaliar apenas com necessidade comprovada |
| D-109 | Ativos locais otimizados e fontes self-hosted licenciadas | Previsibilidade, privacidade e desempenho | Requer inventário e pipeline de conversão |
| D-110 | WCAG 2.2 AA como alvo | Recomendação mensurável derivada do escopo de acessibilidade | Teste manual e automatizado obrigatório |

## Decisões pendentes

| ID | Pergunta | Opções/critério | Bloqueia |
| --- | --- | --- | --- |
| P-004 | Aprovar React Router em Framework Mode com `ssr: false` e prerender das seis rotas? | Recomendação detalhada em [architecture.md](architecture.md); validar output estático e 404 em spike | Fundação técnica |
| P-009 | Quais atributos alimentares serão mostrados? | Só publicar o que possa ser revisado com responsabilidade | Modelo de dados e filtros |
| P-014 | Conteúdo da página Contato | Explicação de case proposta, sem canais enganosos | Redação |
| P-015 | GitHub Actions será usado para CI? | Recomendado após scripts locais; não foi incluído nas autorizações desta fase | Automação de qualidade |
| P-016 | Quais fotografias e qual ferramenta de IA/licença serão usadas? | Aprovar ativos individualmente conforme [photography.md](photography.md) | Implementação visual |
| P-017 | axe será incluído nos testes automatizados? | Recomendado como complemento, nunca substituto do teste manual | Configuração de testes |
| P-018 | Slogan, história e cardápio-base estão aprovados? | Revisar [content.md](content.md), incluindo 24 itens e preços | Implementação de conteúdo |
| P-019 | Qual será o domínio/URL canônica de produção? | Necessário para canonical, sitemap e cartões sociais | Publicação |
| P-020 | Quais rotas serão indexadas em produção? | Recomendação em [seo.md](seo.md); previews permanecem `noindex` | Publicação |
| P-021 | Haverá link para o portfólio real na página Contato? | Exige URL fornecida e aprovada; caso contrário, manter apenas explicação do case | Redação final |
| P-022 | Quais auxiliares de teste serão instalados? | `user-event` e `jest-dom` são recomendados; axe permanece em P-017 | Fundação técnica |

P-014 possui agora uma proposta concreta em [content.md](content.md), mas permanece pendente até aprovação editorial. P-004 foi avaliada, porém a preferência por prerender não equivale à aprovação da integração específica do React Router.

## Tecnologias não recomendadas no início

| Item | Status | Motivo |
| --- | --- | --- |
| Motion | Rejeitada para a fundação; pode ser reconsiderada | CSS atende às animações discretas previstas |
| Redux/Zustand | Rejeitada no MVP | Não existe estado global complexo |
| Biblioteca de formulário | Rejeitada no MVP inicial | Campos e regras são poucos |
| CMS/headless CMS | Rejeitado no MVP | Conteúdo local é suficiente |
| Backend/serverless function | Rejeitado pelo escopo | Contraria a natureza demonstrativa e aumenta risco |
| SDK de mapas/reservas | Rejeitado pelo escopo | Pode sugerir operação real e adiciona terceiros |

## Como atualizar

Ao aprovar ou rejeitar uma proposta, registrar data, responsável e breve justificativa na linha correspondente ou em uma nota abaixo. Se uma decisão mudar, preservar o histórico como “Substituída” e apontar para o novo ID. As escolhas bloqueadoras de uma fase devem estar aprovadas antes de iniciar essa fase no [roadmap](roadmap.md).
