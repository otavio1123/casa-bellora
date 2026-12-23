# Regras para agentes de IA — Casa Bellora

Mais de uma ferramenta de IA trabalha neste repositório, uma de cada vez. Estas regras valem para todas.

## Ao começar

1. Execute `git status` e leia os últimos commits. Mudanças sem commit podem ser trabalho em andamento de outra ferramenta: não as descarte nem sobrescreva.
2. Leia `docs/roadmap.md` para saber a fase atual e `docs/decisions.md` para as decisões.
3. Consulte os documentos do assunto antes de implementar: `content.md`, `wireframes.md`, `components.md`, `design-system.md`, `requirements.md`.

## Limites do projeto

- O restaurante é fictício. O site usa linguagem realista, com aviso discreto no rodapé de todas as páginas, na reserva, no contato e nas políticas (D-010). Não remover esses avisos.
- Somente frontend: sem backend, banco de dados, autenticação, pagamento ou analytics.
- A reserva é uma demonstração. Não enviar nem armazenar dados.
- Não inventar avaliações, prêmios, endereço ou contato apresentados como reais.
- Não tratar uma decisão pendente como aprovada.
- Não adicionar dependências sem aprovação do responsável.
- Registrar imagens e fontes em `docs/assets.md` antes de usá-las.

## Código

- React, TypeScript estrito, React Router Framework Mode (`ssr: false`) e Tailwind CSS.
- Textos da interface em português brasileiro; preços em BRL.
- Conteúdo em `app/content`, separado dos componentes.
- Sem comentários no código: use nomes claros e deixe as explicações em `docs/`.
- Cores pelos tokens de `app/styles/app.css`, sem hexadecimais nos componentes.
- Uma rota nova precisa entrar em `app/routes.ts` e na lista de prerender de `react-router.config.ts`.
- Não criar rewrite catch-all: ele quebraria a resposta 404.

## Ao terminar

1. Execute `npm run check` e informe o resultado real.
2. Atualize o estado da fase em `docs/roadmap.md` e os documentos afetados.
3. Diga o que foi feito e o que ficou pendente.

Commit, push, merge e deploy somente com autorização do responsável.
