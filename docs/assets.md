# Ativos, origem e licenças

As famílias tipográficas foram selecionadas e tiveram suas licenças verificadas; os arquivos estão em `app/assets/fonts`, com as licenças em `app/assets/fonts/licenses`. Fotografias e demais ativos visuais continuam sem seleção. Este documento define o processo obrigatório e será o inventário de cada recurso publicado.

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

| ID       | Arquivo(s)                                          | Tipo               | Autor/fonte                   | URL/prova                                                                                   | Licença/termos      | Atribuição                                          | Alterações                                         | Estado             |
| -------- | --------------------------------------------------- | ------------------ | ----------------------------- | ------------------------------------------------------------------------------------------- | ------------------- | --------------------------------------------------- | -------------------------------------------------- | ------------------ |
| FONT-001 | `app/assets/fonts/cormorant-garamond-latin.woff2`   | Fonte editorial    | The Cormorant Project Authors | [Google Fonts/OFL](https://github.com/google/fonts/blob/main/ofl/cormorantgaramond/OFL.txt) | SIL OFL 1.1         | Preservar copyright e licença junto da distribuição | Subset/conversão somente se necessária e permitida | Licença verificada |
| FONT-002 | `app/assets/fonts/inter-latin.woff2`                | Fonte de interface | The Inter Project Authors     | [Inter/LICENSE](https://github.com/rsms/inter/blob/master/LICENSE.txt)                      | SIL OFL 1.1         | Preservar copyright e licença junto da distribuição | Subset/conversão somente se necessária e permitida | Licença verificada |
| ART-001  | `public/social.png`                                 | Imagem social      | Original do projeto           | Composta com FONT-001, FONT-002 e o arco da marca                                           | Autoral             | Não exige                                           |
| ART-002  | `public/favicon.svg`, `public/apple-touch-icon.png` | Ícone              | Original do projeto           | Desenho do arco da marca                                                                    | Autoral             | Não exige                                           |
| $1       | Nenhum selecionado                                  | Fotografia         | —                             | Ver [photography.md](photography.md)                                                        | A definir por ativo | A definir                                           | A definir                                          | Pendente           |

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
