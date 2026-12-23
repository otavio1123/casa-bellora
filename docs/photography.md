# Plano fotográfico

Direção para produzir ou selecionar imagens próprias, geradas por IA ou licenciadas. Nenhuma fotografia está aprovada ou adicionada ao projeto nesta fase. Toda escolha final deve entrar no inventário de [assets.md](assets.md).

## Direção visual

- Gastronomia italiana contemporânea, sem bandeiras, clichês turísticos ou cenografia temática.
- Luz quente lateral, aproximadamente 2700–3200 K, combinada com sombras naturais e contraste moderado.
- Paleta material: oliva profundo, creme, nogueira, pedra clara, latão envelhecido e linho cru.
- Comida realista, porções plausíveis, molhos e texturas preservados; evitar brilho plástico e saturação excessiva.
- Profundidade de campo moderada: atmosfera sem perder leitura do prato.
- Presença humana por gestos e mãos apenas quando houver autorização ou qualidade anatômica convincente; nenhum rosto é necessário.
- Grão muito discreto e consistente, aplicado somente após otimização editorial.

## Lista de imagens

| ID   | Finalidade/rota         | Proporção principal            | Descrição visual                                                                                                      | Prioridade |
| ---- | ----------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------- | ---------- |
| F-01 | Hero da home            | 16:10 desktop; crop 4:5 mobile | Mesa longa posta ao entardecer, linho creme, madeira escura, taças e luz lateral; área negativa à esquerda para texto | Essencial  |
| F-02 | Manifesto da home       | 4:5                            | Mãos abrindo massa fresca sobre bancada de pedra, farinha sutil e luz quente                                          | Alta       |
| F-03 | Ambiente/home e galeria | 3:2                            | Sala conceitual ampla com verde oliva, madeira e latão, sem placa, endereço ou clientes identificáveis                | Essencial  |
| F-04 | Detalhe de ambiente     | 1:1                            | Encontro de linho, talher, cerâmica e ramo de oliveira                                                                | Média      |
| F-05 | Hero da história        | 16:9; crop 3:2                 | Bancada de preparo com massa, rolo e ingredientes, composição silenciosa                                              | Alta       |
| F-06 | História/Matéria        | 4:3                            | Ingredientes vistos de cima: tomates, ervas, farinha, limão e azeite sem rótulo                                       | Média      |
| F-07 | História/Presença       | 4:5                            | Gesto de servir um prato à mesa, enquadramento sem rosto                                                              | Média      |
| F-08 | Card focaccia           | 4:5                            | Focaccia dourada em cerâmica artesanal, alecrim e azeite                                                              | Alta       |
| F-09 | Card burrata            | 4:5                            | Burrata ao centro, uvas assadas e pistache, fundo creme                                                               | Alta       |
| F-10 | Card tagliatelle        | 4:5                            | Ninho de tagliatelle com ragù bianco, parmesão e sombras suaves                                                       | Essencial  |
| F-11 | Card agnolotti          | 4:5                            | Agnolotti regulares, manteiga de sálvia e avelãs, vista três quartos                                                  | Média      |
| F-12 | Card robalo             | 4:5                            | Filé de robalo dourado, funcho e molho cítrico, prato oliva escuro                                                    | Alta       |
| F-13 | Card melanzana          | 4:5                            | Berinjela tostada, tomate e creme de castanhas, textura evidente                                                      | Alta       |
| F-14 | Card tiramisù           | 4:5                            | Porção de tiramisù com cacau peneirado, luz baixa e fundo de madeira                                                  | Alta       |
| F-15 | Card bebida             | 4:5                            | Spritz de bergamota com reflexos dourados; sem marca de bebida visível                                                | Média      |
| F-16 | Galeria/A casa          | 3:2                            | Entrada interna ou arco arquitetônico sem fachada, número ou localização reconhecível                                 | Média      |
| F-17 | Galeria/A mesa          | 3:2                            | Mesa para quatro antes do serviço, cadeiras vazias e luz de janela                                                    | Alta       |
| F-18 | Galeria/O fogo          | 16:9                           | Chama e frigideira em cozinha, movimento controlado, sem logotipos                                                    | Média      |
| F-19 | Social share            | 1200 × 630                     | Derivação autoral de F-01 ou F-03 com marca e “projeto conceitual” em área segura                                     | Essencial  |
| F-20 | Página 404              | 1:1                            | Prato vazio com um ramo de alecrim e guardanapo dobrado, tom leve e elegante                                          | Baixa      |

As oito imagens de pratos não implicam fotografar os 24 itens. Cards sem foto podem usar composição tipográfica consistente; repetir imagens entre pratos é proibido porque induz interpretação errada.

## Como adicionar ao site

Salve o arquivo em `app/assets/photos` com o ID como nome, por exemplo `F-01.jpg`. O componente `Photo` troca o espaço reservado pela imagem automaticamente. O site usa todos os IDs da lista, exceto F-19, reservado para a imagem de compartilhamento da Fase 07.

## Planejamento de crops

- Capturar ou gerar cada essencial com margem de 15–20% ao redor do assunto.
- Definir ponto focal que sobreviva a `object-fit: cover` em 16:10, 3:2 e 4:5 quando o mesmo ativo tiver múltiplos usos.
- Nunca posicionar texto sobre mãos, rostos, detalhes do prato ou áreas de alto contraste.
- Mobile não deve receber apenas o centro automático; produzir crop editorial próprio quando necessário.
- Registrar dimensões e focal point no dado do ativo.

## Regras para imagens geradas por IA

- Verificar os termos da ferramenta vigentes na data de geração e registrar ferramenta, plano, data e prompt/resumo no inventário privado do projeto.
- Não solicitar estilo de fotógrafo vivo, restaurante específico ou reprodução das referências.
- Proibir logotipos, embalagens reconhecíveis, textos, endereços e rostos reais.
- Revisar mãos, talheres, pratos, massas, reflexos, arquitetura e continuidade física em 100% de zoom.
- Não usar imagem com alimento impossível, letras deformadas ou objetos duplicados.
- Identificar no site as imagens como ilustrativas; indicar geração por IA nos créditos do projeto quando essa for a origem escolhida.
- Preservar original e derivado para rastreabilidade, sem publicar metadados desnecessários.

## Regras para fotografia própria ou licenciada

- Obter autorização de pessoas identificáveis e de propriedade quando aplicável.
- Evitar fotografar endereço, placa, documento, ticket, cartão ou dados de localização.
- Para banco de imagens, confirmar uso em portfólio, modificação, self-hosting e eventual atribuição.
- Não combinar imagens de restaurantes distintos se a montagem sugerir falsamente um único local real; manter o caráter conceitual explícito.
- Remover EXIF de geolocalização dos derivados públicos.

## Tratamento e consistência

- White balance quente, mas preservar brancos do creme e cores naturais dos alimentos.
- Contraste suave, pretos não esmagados e highlights sem estouro.
- Verde oliva pode aparecer em superfície ou objeto, não como filtro global.
- Evitar vinheta pesada, bloom artificial e excesso de grão.
- Usar a mesma curva de cor no ensaio, ajustando prato a prato.

## Entrega técnica futura

- Originais em alta resolução fora do bundle.
- Derivados AVIF e WebP; fallback apenas se necessário pela matriz de navegadores.
- Larguras candidatas: 480, 768, 1024, 1440 e 1920 px, geradas somente quando o uso justificar.
- Dimensões explícitas, `srcset`, `sizes` e alt definidos no inventário.
- Hero mobile dentro do alvo de 250 kB; demais variantes ajustadas ao orçamento de [requirements.md](requirements.md).
- A imagem F-19 precisa de versão sem texto caso o texto não sobreviva à localização ou acessibilidade.

## Textos alternativos preliminares

Alt deve refletir o uso final, não apenas o arquivo. Exemplos:

- F-01 na home: “Mesa posta com linho claro e taças sob luz quente.”
- F-02 na história: “Mãos abrem uma faixa de massa fresca sobre a bancada.”
- F-10 no card: “Tagliatelle com ragù claro e parmesão ralado.”
- F-20 na 404 pode usar `alt=""` se o H1 já comunicar integralmente o erro.

Imagens puramente atmosféricas adjacentes a texto equivalente podem ser decorativas. Créditos e legendas não devem ser escondidos em `alt`.

## Gate de aprovação

- F-01, F-03, F-10, F-19 e ao menos três outros pratos têm candidatos aprovados.
- Origem, licença e transformações estão registradas.
- Crops mobile e desktop foram avaliados com conteúdo real.
- Não há pessoas, marcas, endereço ou localização identificável sem autorização.
- O conjunto parece pertencer à mesma casa conceitual.
- Imagens geradas por IA passaram por revisão anatômica, física e legal.
- Peso estimado cabe no orçamento antes da implementação.
