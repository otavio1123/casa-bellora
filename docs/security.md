# Segurança e privacidade

Embora o MVP seja estático, ainda existem riscos de cadeia de dependências, conteúdo de terceiros, configuração de hospedagem e coleta acidental de dados. A regra central é: não pedir o que não será usado e não transmitir o que deve permanecer demonstrativo.

## Modelo de ameaça proporcional

| Risco                 | Cenário                                       | Controle proposto                                                        |
| --------------------- | --------------------------------------------- | ------------------------------------------------------------------------ |
| Coleta acidental      | Formulário ou analytics envia nome/observação | Sem endpoint, sem SDK de analytics no início, teste de rede              |
| Persistência indevida | Valores ficam em storage ou URL               | Estado apenas em memória; não serializar formulário                      |
| Supply chain          | Pacote comprometido ou desatualizado          | Poucas dependências, lockfile, CI e revisão de atualizações              |
| XSS                   | Conteúdo futuro inserido como HTML            | React escaping, proibir `dangerouslySetInnerHTML`, conteúdo local tipado |
| Link malicioso        | URL externa sem controle                      | Lista explícita, revisão e `rel="noopener noreferrer"` quando aplicável  |
| Clickjacking          | Site embutido em contexto enganoso            | CSP `frame-ancestors 'none'` ou `X-Frame-Options: DENY`                  |
| Vazamento de segredo  | Chave incluída em variável Vite               | Não usar segredo no frontend; revisar bundle e repositório               |
| Dependência remota    | Fontes/imagens/scripts rastreiam visitante    | Self-host de ativos licenciados; evitar terceiros em runtime             |
| Confusão comercial    | Conteúdo sugere restaurante real              | Avisos persistentes e ausência de endereço/mapa/schema comercial         |

## Formulário de reserva

- Solicitar somente nome, data, horário, pessoas e observação opcional.
- Informar junto ao botão de envio e na confirmação: demonstração, sem envio, armazenamento ou reserva real.
- Não pedir e-mail, telefone, documento, endereço, dados de pagamento ou necessidades médicas.
- Validar no cliente para experiência, sem alegar que isso é uma barreira de segurança de servidor.
- Não gravar em `localStorage`, `sessionStorage`, IndexedDB, cookies, URL ou logs.
- Não conectar a `fetch`, `XMLHttpRequest`, beacon, serviço de formulário ou automação.
- Limpar o estado quando a pessoa iniciar outra reserva; atualização da página naturalmente descarta os dados.
- Observações devem ter limite curto e ser tratadas como texto, nunca HTML.

## Dependências

- Adicionar pacote apenas após checar manutenção, licença, tamanho e necessidade.
- Fixar versões por lockfile e instalar no CI com comando reprodutível.
- Habilitar alertas de dependência do GitHub se disponíveis.
- Revisar atualizações; não aplicar mudanças automáticas direto em produção.
- Executar auditoria do gerenciador e tratar vulnerabilidades pela explorabilidade real, sem ignorar severidade.
- Não executar scripts desconhecidos ou copiar snippets das referências.

## Segredos e configuração

Uma aplicação Vite entrega ao navegador variáveis expostas no bundle; prefixos públicos não protegem segredos. O MVP não precisa de chaves. Se uma ferramenta futura exigir segredo, ela não pode ser integrada diretamente ao cliente e exige reavaliação de escopo.

- `.env*` permanece ignorado, exceto exemplo sem valores sensíveis.
- Nunca incluir token, credencial, chave privada ou webhook no repositório.
- Revisar histórico e bundle antes de publicar.
- Configuração pública deve conter somente valores seguros para qualquer visitante.

## Cabeçalhos candidatos

A sintaxe final depende do host e dos recursos realmente usados. Começar restritivo e testar:

```text
Content-Security-Policy: default-src 'self'; img-src 'self' data:; font-src 'self'; style-src 'self'; script-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests
Referrer-Policy: strict-origin-when-cross-origin
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
Cross-Origin-Opener-Policy: same-origin
```

Observações:

- `frame-ancestors` é preferível ao `X-Frame-Options`, mantido por compatibilidade.
- O React Router gera scripts inline que mudam a cada build. Por isso, `scripts/build-output.ts` calcula o hash de cada um e grava a CSP em uma tag `meta` de cada HTML. `frame-ancestors` não funciona em `meta` e vai no cabeçalho de `vercel.json`, com os demais.
- `npm run start:static` aplica os cabeçalhos de `vercel.json`, para testar o build local com a mesma proteção.
- CSP precisa ser validada com o build; ferramentas que injetem estilo inline podem exigir nonce/hash ou mudança de configuração.
- HSTS só deve ser configurado no domínio HTTPS definitivo, com análise do impacto e pelo provedor adequado.
- `connect-src 'self'` não autoriza criar endpoints; apenas limita conexões caso existam.

## Conteúdo e links externos

- Não incorporar mapas, feeds sociais, vídeos ou widgets no MVP.
- Links de referência pertencem à documentação, não precisam aparecer no site público.
- Downloads e ativos devem vir do titular ou distribuidor autorizado.
- SVGs de terceiros devem ser revisados e tratados como código/ativo licenciado.

## Analytics e monitoramento

Decisão aprovada: nenhum analytics no MVP. Não instalar SDK, pixel, tag manager ou coleta própria. Uma mudança futura exige nova decisão com finalidade, dados, retenção, base legal e mecanismo de opt-out/consentimento quando aplicável. Valores de formulário, termos de busca e identificadores persistentes não podem ser registrados.

## Resposta a incidentes no contexto do projeto

1. Retirar temporariamente o deploy se houver risco ao visitante.
2. Identificar versão, dependência ou ativo afetado.
3. Corrigir e revisar histórico para segredos ou material sem licença.
4. Invalidar credenciais se uma foi exposta, mesmo que não devesse existir no frontend.
5. Documentar causa, impacto, correção e teste regressivo.

## Checklist pré-publicação

- Reserva não gera requisições nem storage.
- Bundle não contém segredos ou URLs privadas.
- Dependências e licenças estão revisadas.
- CSP e demais headers aparecem nas respostas do host sem quebrar o site.
- Não há conteúdo HTML não sanitizado ou `dangerouslySetInnerHTML`.
- Recursos são carregados por HTTPS e, preferencialmente, da mesma origem.
- O aviso de caráter fictício aparece no rodapé de todas as rotas.
- Não existem endereço real, mapa, telefone, avaliações ou schema de restaurante.
