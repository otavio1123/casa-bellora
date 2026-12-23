# Ativos, origem e licenças

As famílias tipográficas e as 19 fotografias do site foram aprovadas. Fontes e derivados visuais ficam no repositório; os PNG originais gerados permanecem em armazenamento local externo. Este documento registra origem, condições de uso e transformações de cada família publicada.

## Regra de entrada

Um ativo só pode entrar em `public/` ou `app/assets/` quando houver:

1. fonte original confiável;
2. autor/titular identificado quando disponível;
3. licença ou autorização explícita compatível com uso em portfólio público;
4. prova preservada (URL, arquivo de licença, recibo ou autorização);
5. requisitos de atribuição registrados;
6. confirmação de que marcas, pessoas e propriedades retratadas podem ser usadas no contexto;
7. nome de arquivo e versões derivados documentados.

Disponibilidade para download, presença em busca de imagens, publicação em rede social ou uso por outra referência **não** equivalem a licença.

## Inventário

Preencher uma linha por ativo ou família com a mesma licença. Não aprovar com campos essenciais vazios.

| ID        | Arquivo(s)                                          | Tipo                        | Autor/fonte                           | URL/prova                                                                                   | Licença/termos                   | Atribuição                                          | Alterações                                          | Estado             |
| --------- | --------------------------------------------------- | --------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------- | --------------------------------------------------- | --------------------------------------------------- | ------------------ |
| FONT-001  | `app/assets/fonts/cormorant-garamond-latin.woff2`   | Fonte editorial             | The Cormorant Project Authors         | [Google Fonts/OFL](https://github.com/google/fonts/blob/main/ofl/cormorantgaramond/OFL.txt) | SIL OFL 1.1                      | Preservar copyright e licença junto da distribuição | Subset/conversão somente se necessária e permitida  | Licença verificada |
| FONT-002  | `app/assets/fonts/inter-latin.woff2`                | Fonte de interface          | The Inter Project Authors             | [Inter/LICENSE](https://github.com/rsms/inter/blob/master/LICENSE.txt)                      | SIL OFL 1.1                      | Preservar copyright e licença junto da distribuição | Subset/conversão somente se necessária e permitida  | Licença verificada |
| PHOTO-002 | `public/social.jpg`                                 | Imagem social (F-19)        | OpenAI `image_gen`, a partir da F-03  | [Termos de Uso da OpenAI](https://openai.com/policies/terms-of-use/) e original privado     | Termos vigentes em 23/12/2026    | Transparência sobre geração por IA no site          | Redimensionamento para 1200 × 630 px e JPEG, 127 kB | Aprovado           |
| ART-002   | `public/favicon.svg`, `public/apple-touch-icon.png` | Ícone                       | Original do projeto                   | Desenho do arco da marca                                                                    | Autoral                          | Não exige                                           | Não se aplica                                       | Em uso             |
| PHOTO-001 | `app/assets/photos/F-{ID}-{largura}.webp`           | 19 fotografias ilustrativas | OpenAI `image_gen`, ferramenta nativa | [Termos de Uso da OpenAI](https://openai.com/policies/terms-of-use/) e originais privados   | Termos vigentes em 22–23/12/2026 | Transparência sobre geração por IA no site          | Redimensionamento e WebP, sem alteração visual      | Aprovado           |

Estados: `pendente`, `candidato`, `licença verificada`, `aprovado`, `substituir`, `removido`.

## Fotografias

### Fontes aceitáveis

- Ensaio próprio, com autorização de pessoas identificáveis e do local quando necessária.
- Banco de imagens com licença explícita para uso em portfólio e edição.
- Fotógrafo contratado ou autorização escrita com escopo de publicação.
- Imagem gerada por ferramenta que conceda direitos compatíveis, após revisão dos termos vigentes, riscos de semelhança, marcas e transparência apropriada.

### Verificações

- Licença permite publicação na web, transformação, otimização e uso promocional do portfólio.
- Atribuição é exibida exatamente como exigido.
- Não há logotipos, embalagens, obras ou rostos sem autorização adequada.
- A imagem não veio dos sites de referência.
- Comida e ambiente não sugerem que a foto documenta um Casa Bellora real; legendas podem indicar “imagem ilustrativa”.
- Arquivo original e prova de licença ficam arquivados fora do bundle; derivados otimizados entram no projeto.

A lista de 20 imagens planejadas, proporções, finalidade e direção visual está em [photography.md](photography.md).

### Inventário das fotografias aprovadas

As imagens foram geradas em 22 e 23/12/2026 com a ferramenta nativa `image_gen` e aprovadas visualmente pelo responsável. F-01, F-03 e F-10 definiram a referência; as demais usaram as três como entrada de continuidade. O prompt-base exigiu fotografia editorial realista, luz lateral quente, verde-oliva, nogueira, creme e latão envelhecido, além de proibir textos, marcas, rostos, endereços e logotipos. Os prompts individuais seguiram a descrição de cada ID e, nos pratos, os ingredientes de `app/content/menu.ts`.

Os termos da OpenAI vigentes na geração declaram que, entre usuário e OpenAI e na medida permitida por lei, o usuário possui o Output; também atribuem ao usuário a responsabilidade pelo conteúdo, alertam que resultados podem não ser únicos e proíbem representar Output como produzido por pessoa quando não foi. Isso não elimina revisão humana, direitos de terceiros ou a necessidade de reconferir os termos antes da publicação.

| ID   | Original (px) | Derivados WebP (larguras) | Peso total | Estado   |
| ---- | ------------- | ------------------------- | ---------- | -------- |
| F-01 | 1122 × 1402   | 480, 768, 1122            | 229,4 KiB  | Aprovado |
| F-02 | 1122 × 1402   | 480, 1122                 | 170,7 KiB  | Aprovado |
| F-03 | 1536 × 1024   | 480, 768, 1536            | 227,0 KiB  | Aprovado |
| F-04 | 1254 × 1254   | 480, 800                  | 100,4 KiB  | Aprovado |
| F-05 | 1672 × 941    | 480, 960, 1672            | 250,5 KiB  | Aprovado |
| F-06 | 1448 × 1086   | 480, 960                  | 134,7 KiB  | Aprovado |
| F-07 | 1122 × 1402   | 480, 1122                 | 129,0 KiB  | Aprovado |
| F-08 | 1122 × 1402   | 480, 1122                 | 171,4 KiB  | Aprovado |
| F-09 | 1122 × 1402   | 480, 1122                 | 161,7 KiB  | Aprovado |
| F-10 | 1122 × 1402   | 480, 1122                 | 187,4 KiB  | Aprovado |
| F-11 | 1122 × 1402   | 480, 1122                 | 159,2 KiB  | Aprovado |
| F-12 | 1122 × 1402   | 480, 1122                 | 192,7 KiB  | Aprovado |
| F-13 | 1122 × 1402   | 480, 1122                 | 166,3 KiB  | Aprovado |
| F-14 | 1122 × 1402   | 480, 1122                 | 173,6 KiB  | Aprovado |
| F-15 | 1122 × 1402   | 480, 1122                 | 134,5 KiB  | Aprovado |
| F-16 | 1536 × 1024   | 480, 960                  | 66,6 KiB   | Aprovado |
| F-17 | 1536 × 1024   | 480, 960, 1536            | 203,6 KiB  | Aprovado |
| F-18 | 1672 × 941    | 480, 960, 1672            | 167,1 KiB  | Aprovado |
| F-20 | 1254 × 1254   | 480, 800                  | 90,8 KiB   | Aprovado |

Os 43 derivados somam 3,04 MiB. A variante `F-01-480.webp`, usada como candidata mobile do hero, pesa 24,9 KiB. Os arquivos WebP não preservam metadados dos PNG originais. F-19 foi aprovada em 23/12/2026 e publicada como `public/social.jpg`, em JPEG para ficar leve nas prévias de links; ela substitui a imagem tipográfica anterior (ART-001).

### Derivados

Registrar crop, correção de cor e formatos. Gerar larguras conforme uso real, preferencialmente AVIF/WebP e fallback quando a matriz de browsers exigir. Remover metadados EXIF desnecessários, especialmente localização e identificação do dispositivo.

## Fontes

Critérios para as duas famílias propostas:

- suporte a português brasileiro e caracteres italianos necessários;
- licença de desktop não basta: confirmar webfont/self-hosting;
- permitir conversão/subsetting somente se a licença autorizar;
- usar WOFF2 de fonte oficial;
- preservar OFL, copyright ou atribuição quando exigidos;
- limitar pesos e estilos ao necessário.

Fontes sob SIL Open Font License costumam permitir self-hosting e modificação com condições, mas a licença de cada arquivo deve ser lida. Google Fonts pode ser uma fonte de arquivos abertos, porém os arquivos devem ser baixados do projeto oficial e a licença correspondente preservada; não carregar do CDN por padrão.

### Famílias aprovadas

| Papel              | Família            | Licença verificada | Uso planejado                                                                 |
| ------------------ | ------------------ | ------------------ | ----------------------------------------------------------------------------- |
| Editorial serifada | Cormorant Garamond | SIL OFL 1.1        | H1–H3, manifesto e números editoriais; pesos 500/600 candidatos               |
| Interface sans     | Inter              | SIL OFL 1.1        | Corpo, navegação, filtros, formulários e preços; pesos 400/500/600 candidatos |

A verificação de licença foi concluída em 22/12/2026 nos repositórios oficiais vinculados no inventário. A aprovação não autoriza baixar arquivos de agregadores: a implementação deve obter os binários de fonte oficial, confirmar que o arquivo específico está coberto pela licença e incluir o texto OFL/copyright. Os pesos finais dependem de teste de legibilidade e orçamento.

## Ícones

- Lucide React foi aprovado. Na implementação, registrar versão e licença do pacote e manter o aviso exigido na distribuição/documentação.
- SVG local precisa ter autor e licença, mesmo que seja “apenas um ícone”.
- Ícones desenhados para o projeto devem ser marcados como autorais/originais.
- Não extrair SVG de sites de referência.

## Logotipo, grafismos e texturas

- Criar identidade original para Casa Bellora.
- Verificar disponibilidade do nome/marca apenas se o projeto evoluir além de portfólio; não alegar registro.
- Texturas de papel, grão e ornamentos também são ativos licenciáveis.
- Guardar arquivos-fonte e exportações; documentar tipografia convertida em curvas quando aplicável.

## Conteúdo textual e cardápio

- Nomes, descrições, história e microcopy devem ser originais.
- Nomes genéricos de pratos podem ser usados, mas descrições e seleção não devem copiar cardápios de referência.
- Receitas e alegações alimentares exigem revisão; não afirmar ausência de alergênicos ou contaminação.
- Preços são fictícios e demonstrativos.
- Não copiar avaliações, citações de imprensa ou biografias.

## Recursos de terceiros e código

Dependências npm devem ter licença compatível registrada pelo lockfile e revisada antes do release. Se qualquer trecho de código de referência for usado no futuro:

- confirmar licença no commit/versão exata;
- preservar notices e atribuições;
- documentar arquivo, trecho, alterações e origem;
- evitar código de repositório sem licença.

Na consulta de 22/12/2026, `cnafateh/SeraDigitalRestaurantMenu` exibia licença MIT; `neverjunior05/restaurant-menu-app` não exibia licença identificável. Isso não concede direito sobre fotografias ou marcas incluídas nesses repositórios. Detalhes em [references.md](references.md).

## Organização proposta

```text
public/
├── favicon/
├── images/
│   ├── gallery/
│   ├── menu/
│   └── social/
└── licenses/
    └── third-party-notices.txt

app/assets/
└── fonts/
    ├── cormorant-garamond-latin.woff2
    ├── inter-latin.woff2
    └── LICENSE.txt
```

Não criar essas pastas até existirem ativos aprovados. `public/licenses` só é necessário se a distribuição/atribuição exigir ou se for escolhido como convenção do projeto.

## Convenção de nomes

- Minúsculas, ASCII e hífens: `tagliatelle-cogumelos-960.webp`.
- Incluir largura no derivado raster quando útil.
- Evitar nome do banco, ID opaco ou texto promocional no arquivo público.
- Não sobrescrever o original; derivados devem ser reproduzíveis.

## Checklist pré-publicação

- Todos os arquivos do build aparecem no inventário ou são gerados pelo projeto.
- Licenças e recibos continuam acessíveis e correspondem ao arquivo usado.
- Atribuições aparecem no local exigido.
- EXIF e localização foram removidos quando desnecessários.
- Não há hotlink de imagens, fontes ou scripts.
- Não há material proveniente das referências sem autorização.
- Imagem social, favicon, logotipo, fontes e ícones também foram auditados.
- O repositório possui licença própria definida ou mantém aviso explícito de direitos reservados/ausência de licença.
