# Visão geral

## Produto

Casa Bellora — Ristorante Italiano é uma experiência web fictícia para demonstrar capacidade profissional em frontend, direção visual e apresentação digital para restaurantes. O site deve transmitir acolhimento, tradição e cuidado contemporâneo sem se passar por um estabelecimento real.

## Objetivos

- Apresentar ambiente, história e identidade visual com linguagem editorial.
- Dar protagonismo a fotografias gastronômicas licenciadas e bem otimizadas.
- Permitir explorar um cardápio demonstrativo por categoria, busca e filtros.
- Simular uma reserva com validação local, sem transmitir ou persistir dados.
- Entregar uma experiência inclusiva, rápida e consistente do celular ao desktop.
- Servir como case de portfólio, com decisões técnicas justificáveis e documentação auditável.

## Públicos e necessidades

| Público                      | Necessidade principal                         | Resposta do produto                                                       |
| ---------------------------- | --------------------------------------------- | ------------------------------------------------------------------------- |
| Potencial cliente            | Avaliar qualidade visual e maturidade técnica | Experiência polida, responsiva e transparente                             |
| Visitante demonstrativo      | Conhecer proposta, ambiente e pratos          | Navegação clara, galeria e cardápio pesquisável                           |
| Recrutador ou equipe técnica | Entender decisões e qualidade de execução     | Arquitetura simples, testes e documentação                                |
| Pessoa com deficiência       | Consumir e operar o conteúdo sem barreiras    | Semântica, teclado, contraste, alternativas textuais e movimento reduzido |

## Escopo do MVP

Rotas previstas:

| Rota proposta | Página                  | Resultado esperado                                        |
| ------------- | ----------------------- | --------------------------------------------------------- |
| `/`           | Início                  | Posicionamento, destaques, ambiente e chamadas principais |
| `/historia`   | Nossa história          | Narrativa fictícia explicitamente identificada            |
| `/cardapio`   | Cardápio digital        | Categorias, busca, filtros e detalhes de pratos           |
| `/galeria`    | Galeria e ambiente      | Imagens responsivas com descrições úteis                  |
| `/reservas`   | Reservas demonstrativas | Formulário local, validação e confirmação simulada        |
| `/contato`    | Contato/sobre o projeto | Explicação do case, sem canais ou localização inventados  |
| `/politicas`  | Privacidade e termos    | Caráter fictício, dados e uso do conteúdo                 |
| `*`           | 404                     | Recuperação clara e retorno à navegação                   |

## Fora do escopo

- Backend, APIs próprias, banco de dados e painel administrativo.
- Contas, autenticação ou perfis.
- Pagamentos, pedidos, delivery, lista de espera ou reserva real.
- Persistência de dados pessoais, analytics invasivo ou marketing por e-mail.
- Avaliações, depoimentos ou selos de reconhecimento inventados.
- Endereço comercial real, mapa, perfil empresarial ou integração com Google Maps.
- Internacionalização no MVP, salvo aprovação posterior.

## Conteúdo e transparência

O nome, a história, os pratos e os dados operacionais serão criações originais e fictícias. O aviso de caráter demonstrativo deve aparecer no rodapé de todas as páginas e próximo a qualquer ação que possa parecer transacional. O formulário de reserva deve informar antes do preenchimento que nada será enviado ou armazenado.

## Indicadores de sucesso do MVP

- Todas as rotas e tarefas principais são utilizáveis em 320 px de largura e com teclado.
- Busca, filtros, menu móvel e formulário funcionam sem rede após o carregamento inicial.
- Não há requisições de envio no fluxo de reserva.
- Não há violações críticas ou sérias em auditoria automatizada de acessibilidade, complementada por verificação manual.
- Metas de desempenho e qualidade descritas em [requirements.md](requirements.md) são atendidas no build de produção.
- Todo ativo publicado possui origem e licença registradas em [assets.md](assets.md).

## Restrições e premissas

- Idioma aprovado: português do Brasil.
- Moeda aprovada: real brasileiro, com preços marcados como demonstrativos.
- O conteúdo é planejado como local e versionado; a modelagem em módulos tipados permanece como proposta D-103.
- A hospedagem de produção é a Vercel.
- A estratégia recomendada é prerender estático sem servidor em runtime; a integração foi aprovada em P-004 e validada localmente.
- Implementação só começa após aprovação desta fase e das decisões bloqueadoras.

## Relações com outros documentos

Requisitos verificáveis estão em [requirements.md](requirements.md), decisões em [decisions.md](decisions.md), conteúdo em [content.md](content.md), wireframes e jornadas em [wireframes.md](wireframes.md), componentes em [components.md](components.md), fotografia em [photography.md](photography.md), sequência de entrega em [roadmap.md](roadmap.md) e regras de ativos em [assets.md](assets.md).
