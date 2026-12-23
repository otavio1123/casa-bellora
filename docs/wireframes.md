# Wireframes textuais e jornadas

> Desde D-012, as páginas internas abrem com uma faixa verde-oliva.
>
> Desde D-010, a faixa superior e os rótulos de simulação foram removidos. O aviso de portfólio fica no rodapé, na reserva, no contato e nas políticas.

Wireframes de baixa fidelidade para orientar hierarquia, conteúdo e comportamento. Eles não definem medidas finais nem autorizam implementação. A referência canônica dos textos é [content.md](content.md) e a dos componentes é [components.md](components.md).

## Estrutura global

### Desktop

```text
[Pular para o conteúdo]
[Faixa: projeto conceitual / restaurante fictício]
[Marca] [Início História Cardápio Galeria Contato] [Simular reserva]
────────────────────────────────────────────────────────────
[main: conteúdo único da rota]
────────────────────────────────────────────────────────────
[Marca + slogan] [Navegação] [Aviso fictício] [Créditos legais]
```

- Cabeçalho inicialmente transparente apenas se o contraste sobre a imagem for garantido; caso contrário, usar superfície sólida.
- Após rolagem, pode permanecer compacto sem ocultar conteúdo ou capturar foco.
- “Reservas” é uma ação destacada, mas sempre usa linguagem de simulação.

### Mobile

```text
[Faixa demonstrativa em até duas linhas]
[Marca]                            [Menu]
[Drawer: links + Simular reserva + aviso]
─────────────────────────────────────────
[main em uma coluna]
─────────────────────────────────────────
[Rodapé empilhado]
```

- Drawer ocupa a largura necessária, mantém foco, fecha com `Escape`, clique no backdrop e seleção de rota.
- Marca e botão de menu permanecem separados da faixa informativa.
- Nenhum CTA fixo cobre conteúdo ou teclado virtual.

## Início — `/`

### Desktop

```text
[Hero verde-oliva: texto à esquerda | fotografia em arco à direita, apoiada na base]
[H1 Casa Bellora]
[Slogan]
[Introdução curta]
[Explorar o cardápio] [Reservar uma mesa]

[Destaques: 1 prato grande | 2 pratos menores]

[Prévia do cardápio: 8 itens com linha pontilhada e preço, em 2 colunas]
[Ver cardápio completo]

[Manifesto em letras grandes sobre faixa verde-oliva]

[História: fotografia em arco | texto e 3 princípios]
[Conhecer a história]

[Mosaico de ambiente: 1 imagem ampla + 2 detalhes]
[Ver galeria]

[Faixa final de reserva]
```

### Mobile

- Hero empilhado: texto primeiro e fotografia 4:5 depois; CTA principal em largura confortável, secundário como link.
- Destaques em lista vertical; não usar carrossel obrigatório.
- História e galeria seguem a ordem textual antes de composições decorativas.
- Os dois pratos menores usam fotografia ao lado do texto para encurtar a página.

## História — `/historia`

### Desktop

```text
[Page intro: eyebrow + H1 + aviso de história conceitual]
[Fotografia panorâmica]
[Texto principal em 2 colunas editoriais: corpo | citação/manifesto]
[Três princípios: Tempo | Matéria | Presença]
[Ensaio: detalhe de massa + mesa preparada]
[CTA para cardápio]
```

### Mobile

- Uma única coluna; nunca dividir o texto em colunas estreitas.
- Aviso fictício aparece antes da narrativa.
- Princípios viram blocos consecutivos numerados.
- Imagens intercalam a leitura sem mudar a ordem semântica.

## Cardápio — `/cardapio`

### Desktop

```text
[Page intro + aviso de preços demonstrativos]
[Busca................................] [Limpar]
[Categorias roláveis/segmentadas]
[Filtros ativos]                         [24 resultados]
─────────────────────────────────────────────────
[Título da categoria]
[Card prato] [Card prato] [Card prato]
[...]
[Aviso de ingredientes/alergênicos]

[Dialog ao ativar card]
┌───────────────────────────────────────────────┐
│ [Foto] [Nome] [Preço]                    [X]  │
│        [Descrição]                            │
│        [Ingredientes]                         │
│        [Aviso]              [Fechar]          │
└───────────────────────────────────────────────┘
```

- Busca, categoria e filtros aprovados sincronizam com query string.
- Controles podem permanecer sticky abaixo do cabeçalho somente se não ocuparem altura excessiva.
- Mudança de query atualiza resultados sem mover foco automaticamente.
- O modal abre por botão/link “Ver detalhes”, recebe foco e retorna ao acionador ao fechar.

### Mobile

- Busca em largura total, abaixo das categorias.
- Categorias em uma linha com rolagem horizontal no celular e quebra de linha em telas maiores, seguidas da busca (D-014).
- Cards em uma coluna; imagem 4:5 ou 1:1 conforme disponibilidade.
- Modal ocupa quase toda a viewport, com cabeçalho/fechar persistente e conteúdo rolável interno; não deve parecer nova rota.
- Ao compartilhar/recarregar a URL, busca e filtros reaparecem; modal não precisa ser codificado na URL no MVP.

### Estados

- **Sem filtro:** 24 itens agrupados por categoria.
- **Com filtro:** lista plana ou agrupada, desde que contagem e categoria permaneçam claras.
- **Vazio:** mensagem e botão “Ver cardápio completo”.
- **Dados inválidos:** aviso neutro e retorno ao início, sem expor stack trace.

## Galeria — `/galeria`

### Desktop

```text
[Page intro]
[Imagem hero 16:9]
[A casa: grade assimétrica 2 + 1]
[O gesto: faixa horizontal + detalhe vertical]
[O prato: grade regular de destaques]
[Legenda: imagens ilustrativas + créditos quando exigidos]
[CTA História] [CTA Cardápio]
```

### Mobile

- Uma coluna com alternância controlada entre 4:5, 1:1 e 3:2.
- Não usar masonry que altere ordem de leitura ou produza saltos de layout.
- Imagens não precisam abrir lightbox no MVP; se houver ampliação futura, será uma decisão separada.
- Créditos aparecem como legenda ou seção final, conforme a licença.

## Reservas — `/reservas`

### Desktop

```text
[Page intro]
[Aviso forte: simulação local, sem envio ou armazenamento]
[Fotografia ambiente 4:5] | [Formulário]
                          | [Nome fictício]
                          | [Data] [Horário]
                          | [Pessoas]
                          | [Observações opcionais]
                          | [Concluir simulação]
[Como funciona: 3 passos curtos]
```

Após sucesso, o formulário é substituído ou acompanhado por:

```text
[Ícone de confirmação]
[Simulação concluída]
[Nenhuma reserva foi criada e nenhum dado foi armazenado]
[Resumo não sensível da simulação, se aprovado]
[Iniciar nova simulação] [Explorar cardápio]
```

### Mobile

- Aviso vem antes da fotografia e do primeiro campo.
- Fotografia pode ir abaixo do formulário para priorizar tarefa e reduzir LCP.
- Data e horário ficam empilhados quando não houver largura.
- Em erro, foco vai ao resumo; cada mensagem permanece associada ao campo.
- Não persistir valores ao navegar ou recarregar.

## Contato — `/contato`

### Desktop

```text
[Page intro: “Uma casa que existe apenas como conceito”]
[Bloco editorial sobre o projeto]
[Cartões: Design editorial | Cardápio digital | Acessibilidade]
[Aviso: sem endereço, telefone, e-mail comercial ou atendimento]
[Voltar ao início]
```

### Mobile

- Texto e cartões em uma coluna.
- Nenhum mapa, placeholder de endereço, link `tel:` ou `mailto:`.
- Eventual link para portfólio depende de URL real aprovada.

## 404 — rota desconhecida

### Desktop

```text
[Cabeçalho simplificado]
[Ilustração/foto de prato vazio] [Erro 404]
                                 [H1]
                                 [Texto]
                                 [Início] [Cardápio]
[Rodapé compacto]
```

### Mobile

- Conteúdo centralizado em uma coluna; imagem não antecede a identificação do erro se atrasar o entendimento.
- `noindex`; acesso direto deve responder HTTP 404 na Vercel.
- A versão estática `404.html` e a view catch-all devem compartilhar conteúdo e aparência.

## Fluxo de navegação

```text
Entrada por busca/social
        ↓
      Início ─────→ História
        │              │
        ├──────────→ Galeria
        │              │
        ├──────────→ Cardápio ─→ Busca/filtros ─→ Modal do prato
        │                                      │
        └──────────→ Reserva ←─────────────────┘
                           ↓
                    Confirmação simulada

Qualquer rota ─→ Contato/sobre o projeto
URL inválida ─→ 404 ─→ Início ou Cardápio
```

## Jornadas principais

### Jornada A — Conhecer o conceito

1. Entra na home e reconhece imediatamente que é um projeto fictício.
2. Lê slogan e manifesto.
3. Visita História e Galeria.
4. Retorna ao Cardápio ou ao início sem perder orientação.

**Sucesso:** entende proposta, atmosfera e natureza conceitual sem confundir com restaurante real.

### Jornada B — Encontrar um prato

1. Acessa Cardápio diretamente ou pela home.
2. Busca nome/ingrediente e seleciona categoria.
3. Copia ou recarrega a URL mantendo os critérios.
4. Abre o modal, lê ingredientes e fecha retornando ao mesmo card.

**Sucesso:** encontra e examina um item apenas com teclado, sem estado oculto.

### Jornada C — Testar a reserva

1. Ativa “Simular reserva”.
2. Lê o aviso de que nada será enviado ou armazenado.
3. Preenche dados fictícios, corrige erros e conclui.
4. Vê confirmação simulada e pode reiniciar ou explorar o cardápio.

**Sucesso:** compreende o comportamento do produto sem acreditar que houve reserva real.

### Jornada D — Recuperar-se de erro

1. Abre uma URL inexistente.
2. Recebe página personalizada com status HTTP 404 em navegação direta.
3. Segue para início ou cardápio.

**Sucesso:** recupera-se em uma ação e a URL inválida não é indexada.

## Critérios para aprovar os wireframes

- Toda página contém objetivo, H1, aviso necessário e próxima ação clara.
- Desktop e mobile preservam a mesma ordem semântica.
- Não existe carrossel, hover ou animação obrigatória para acessar conteúdo.
- Os fluxos de cardápio, modal, menu móvel e reserva incluem foco, erro e estados vazios.
- Nenhum wireframe contém endereço, contato, avaliação ou disponibilidade comercial falsa.
- A fotografia planejada possui fallback de layout e não substitui texto essencial.
