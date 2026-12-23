# Estratégia de testes

O objetivo é reduzir risco nos fluxos importantes sem transformar um site de portfólio em uma suíte desproporcional. A pirâmide privilegia funções puras e testes de integração do comportamento visível; detalhes internos de componentes não devem ser testados.

## Ferramentas

- **Vitest:** aprovado como runner e cobertura de funções.
- **React Testing Library:** aprovada para componentes e fluxos pela perspectiva do usuário.
- **user-event:** aprovado para interações realistas.
- **jest-dom:** aprovado para asserções de DOM acessíveis.
- **axe-core:** aprovado em P-017 e usado diretamente por `app/test/axe.ts`. No jsdom ele não avalia contraste de cores, que exige conferência no navegador.
- **Playwright:** opcional para smoke tests multirrota e navegação direta; só adicionar se o custo for justificado após os testes de integração.
- **Lighthouse CI:** opcional no CI; inicialmente pode ser uma auditoria de release documentada para evitar instabilidade.

## Medição de velocidade

Medição de 22/12/2026 no build local, no Chrome com tela de celular, processador 4 vezes mais lento e rede de 1,6 Mbps. Duas execuções por página, ainda sem fotografias. Não substitui o Lighthouse.

| Página      | LCP           | CLS | JavaScript transferido |
| ----------- | ------------- | --- | ---------------------- |
| `/`         | 0,9 s a 1,3 s | 0   | 136 kB                 |
| `/cardapio` | 0,9 s         | 0   | 138 kB                 |
| `/galeria`  | 0,9 s         | 0   | 134 kB                 |
| `/reservas` | 0,9 s         | 0   | 135 kB                 |

O CLS da página inicial era 0,134 por causa da troca de fontes. As fontes reserva com medidas ajustadas em `app.css` corrigiram o salto.

### Medição após a integração fotográfica

Medição de 23/12/2026 no build estático local, em Microsoft Edge 159 headless, cache desabilitado, processador 4 vezes mais lento, latência de 150 ms e download de 1,6 Mbps. Uma execução por rota e viewport, com espera de 3 segundos após `load`; os valores são aproximações de laboratório e não substituem Lighthouse ou dados de campo.

| Viewport    | Rotas verificadas | Intervalo de LCP | Maior CLS | Imagens quebradas | Overflow horizontal |
| ----------- | ----------------- | ---------------- | --------- | ----------------- | ------------------- |
| 320 × 900   | 8                 | 1,35–2,11 s      | 0         | 0                 | 0 px                |
| 768 × 1024  | 8                 | 1,18–1,86 s      | 0,0041    | 0                 | 0 px                |
| 1440 × 1000 | 8                 | 1,17–2,22 s      | 0,0017    | 0                 | 0 px                |

As oito rotas foram `/`, `/historia`, `/cardapio`, `/galeria`, `/reservas`, `/contato`, `/politicas` e uma URL inexistente. A resposta 404 da última rota foi o único erro de recurso registrado no console e é o comportamento HTTP esperado. Os resultados atendem aos limites LCP ≤ 2,5 s e CLS ≤ 0,1; a auditoria visual confirmou os recortes de F-01, F-03, F-05 e F-17.

Uma repetição em 320 px no build final, com o computador com menos de 1 GB de memória livre, oscilou muito: a página inicial ficou entre 1,58 e 1,62 s em três medições seguidas, depois de um pico isolado de 8,27 s, e `/historia` variou de 3,08 a 4,41 s. No mesmo período, `/contato`, que não tem fotografia, variou de 1,87 a 4,09 s, o que aponta para a carga da máquina. CLS 0, sem imagens quebradas nem overflow. O LCP precisa ser confirmado com Lighthouse no endereço publicado.

### Lighthouse no site publicado

PageSpeed Insights de 23/12/2026, página inicial em `https://otavio1123.github.io/casa-bellora/`, celular emulado e 4G lento, com Lighthouse 13.9.0. Uma única execução.

| Desempenho | Acessibilidade | Boas práticas | SEO | LCP   | TBT  | CLS |
| ---------- | -------------- | ------------- | --- | ----- | ---- | --- |
| 100        | 100            | 100           | 63  | 1,8 s | 0 ms | 0   |

Repetição no mesmo dia em `https://casa-bellora.vercel.app/`, nas mesmas condições: 100, 100, 100 e 66, com LCP de 1,2 s, TBT de 0 ms e CLS 0.

A nota de SEO cai somente pelo `noindex` intencional. O LCP confirma que a oscilação local vinha da máquina. No mesmo dia, as sete páginas e a 404 não tiveram rolagem horizontal em 320, 390, 480, 768, 1024, 1440 e 1920 px, nem violações do axe em 390 e 1440 px, no Edge.

## Como executar

| Comando                                            | Verificação                                                         |
| -------------------------------------------------- | ------------------------------------------------------------------- |
| `npm run check`                                    | Todas as verificações abaixo, em sequência                          |
| `npm run format:check`                             | Prettier                                                            |
| `npm run lint`                                     | ESLint, sem warnings                                                |
| `npm run typecheck`                                | Tipos de rota e TypeScript                                          |
| `npm run test`                                     | Vitest, Testing Library e axe                                       |
| `npm run build`                                    | Build, prerender e `404.html`                                       |
| `npm run start:static`                             | Serve o build em `http://127.0.0.1:4173` para testar rotas e status |
| `node scripts/audit-visual.mjs <largura> <altura>` | Audita o build no Edge, gera métricas e capturas temporárias        |

A suíte cobre o menu móvel, o foco na navegação, as páginas institucionais, os filtros do cardápio, a sincronização com a URL, o modal de detalhes, a galeria, a validação da reserva simulada, a ausência de envio e armazenamento e o axe em cada página implementada. O jsdom não implementa `showModal`; `app/test/setup.ts` fornece uma versão mínima, e contenção de foco e `Escape` precisam ser conferidos no navegador.

## Camadas

### 1. Testes unitários

Cobrem lógica pura e de alto retorno:

- normalização de texto com acentos;
- combinação de busca, categoria e tags;
- formatação de moeda;
- validação de data, horário e quantidade de pessoas;
- validação do schema local de pratos, se criada;
- geração de metadados e URLs canônicas.

### 2. Testes de integração de componentes

Cobrem comportamento e semântica:

- abrir e fechar navegação móvel com mouse e teclado;
- atualizar resultados, mostrar contagem, estado vazio e limpar filtros;
- abrir/fechar o modal de prato e restaurar foco;
- inicializar busca/categoria a partir da query string e atualizar a URL sem perder resultados;
- submeter reserva inválida, associar erros, preservar valores e focar resumo;
- concluir simulação sem chamar `fetch` ou outro transporte;
- navegar entre rotas e reconhecer a rota ativa;
- recuperar de uma URL desconhecida na 404.

### 3. Smoke/end-to-end

Se Playwright for aprovado, limitar ao percurso de maior valor:

1. Abrir a home por URL direta.
2. Ir ao cardápio, buscar um prato e limpar a busca.
3. Abrir reserva, confirmar o aviso demonstrativo e validar um envio local.
4. Recarregar uma rota interna no preview de produção.
5. Abrir URL inválida e voltar ao início.

O smoke test de hospedagem deve também confirmar resposta HTTP 200 nas seis rotas conhecidas e 404 em uma rota aleatória. Uma view de 404 renderizada com status 200 reprova o gate de SEO.

### 4. Verificações estáticas

- `tsc --noEmit` ou verificação equivalente.
- ESLint sem warnings no CI.
- Formatação com Prettier.
- Build de produção.
- Verificação de links Markdown e links internos, se houver ferramenta leve aprovada.
- Auditoria de dependências e licença em cadência definida.

## Matriz por requisito

| Requisito              | Unitário                 | Integração                    | Manual/auditoria                |
| ---------------------- | ------------------------ | ----------------------------- | ------------------------------- |
| RF-01 Navegação        | —                        | menu, rota ativa, foco        | teclado e leitor de tela        |
| RF-04 a RF-06 Cardápio | filtros e formato        | pesquisa, filtros, detalhe    | conteúdo e responsividade       |
| RF-07 Galeria          | —                        | fallback de imagem, se houver | crop, alt, zoom e performance   |
| RF-08 Reserva          | regras de validação      | erro e sucesso local          | painel de rede e linguagem      |
| RF-10 404              | metadados                | recuperação                   | navegação direta no host        |
| RNF-01 Responsividade  | —                        | —                             | viewports, zoom e browsers      |
| RNF-02 Acessibilidade  | funções quando aplicável | axe + interação               | checklist WCAG e leitor de tela |
| RNF-03 Performance     | —                        | —                             | Lighthouse e análise de bundle  |
| RNF-04 SEO             | metadados                | troca por rota                | HTML/crawler e cartões sociais  |
| RNF-05 Segurança       | validação                | ausência de transporte        | headers, dependências e storage |

## Checklist manual de acessibilidade

Executar nas seis rotas e na 404, com prioridade para cardápio e reserva:

- Navegar somente com teclado, incluindo `Shift+Tab` e `Escape`.
- Confirmar foco visível, ordem lógica e ausência de armadilhas.
- Testar zoom de 200% e largura equivalente a 320 CSS px.
- Verificar landmarks, títulos, hierarquia de headings e nomes acessíveis.
- Confirmar que erros não dependem apenas de cor e são anunciados.
- Testar menu e formulário com pelo menos NVDA + Firefox ou VoiceOver + Safari; idealmente ambos antes da publicação.
- Ativar movimento reduzido e verificar que transições não bloqueiam conteúdo.
- Forçar aumento de texto e preferências de contraste quando suportado.
- Revisar texto alternativo com contexto, marcando imagens decorativas corretamente.
- Confirmar que filtros e contagem de resultados não geram anúncios excessivos.

## Responsividade e browsers

Conjunto mínimo manual:

- 320 × 568 e 375 × 667: mobile estreito.
- 768 × 1024: tablet/reflow intermediário.
- 1280 × 800 e 1440 × 900: desktop.
- Zoom de 200% em desktop.
- Últimas duas versões estáveis de Chrome, Edge, Firefox e Safari no momento do release, dentro da disponibilidade de ambientes.

Dispositivos reais são preferíveis para ao menos um teste iOS/Safari e um Android/Chrome. Emulação não substitui completamente teclado virtual, viewport e desempenho real.

## Performance

Auditar o build de produção com cache limpo e perfil mobile documentado. Registrar data, commit, ferramenta, versão e condições. Medir:

- Lighthouse nas rotas `/`, `/cardapio`, `/galeria` e `/reservas`.
- tamanho do JavaScript inicial e chunks;
- tamanho e formato das imagens por viewport;
- LCP, CLS e tarefas longas;
- número de fontes/pesos e comportamento durante carregamento.

As metas estão em [requirements.md](requirements.md). Uma regressão acima do orçamento bloqueia release ou exige justificativa registrada.

## Cobertura

Não há meta percentual global nesta fase. Cobertura numérica pode incentivar testes sem valor. Critério de pronto:

- toda regra de filtro e validação tem casos positivos, negativos e limites;
- todo fluxo crítico tem ao menos um teste de integração;
- bugs regressivos recebem teste quando reproduzíveis;
- código inacessível ou puramente visual não é artificialmente exercitado por porcentagem.

## Pipeline de CI

Configurado em `.github/workflows/ci.yml`; a primeira execução ocorrerá quando a branch for enviada em um pull request. Em pull requests e na branch principal:

1. instalar pelo lockfile em versão Node fixada;
2. formatação;
3. lint;
4. verificação de tipos;
5. testes automatizados;
6. build;
7. smoke test opcional no artefato estático.

O CI não deve fazer deploy de produção automaticamente até a política de publicação ser aprovada.

## Evidências de release

- Saída do CI verde.
- Checklist manual preenchido com ambiente e responsável.
- Relatório Lighthouse e orçamento de bundle.
- Verificação de links, metadados, `robots.txt` e sitemap.
- Painel de rede confirmando ausência de envio na reserva.
- Inventário de ativos e licenças revisado.
