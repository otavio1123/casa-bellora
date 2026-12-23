# Publicação

## Onde o site está

| Ambiente     | Endereço                                   | Indexação |
| ------------ | ------------------------------------------ | --------- |
| GitHub Pages | https://otavio1123.github.io/casa-bellora/ | Bloqueada |
| Vercel       | Prevista em P-005, ainda não configurada   | A definir |

## Como uma mudança chega ao ar

1. Trabalhar em uma branch e executar `npm run check`.
2. Abrir um pull request. O job `quality` repete as verificações.
3. Fazer o merge na `main` com autorização do responsável.
4. O job `publish` de `.github/workflows/ci.yml` gera o build com `BASE_PATH` e publica. Se `quality` falhar, nada é publicado e o site continua na versão anterior.

A origem do Pages, nas configurações do repositório, precisa ser **GitHub Actions**. A branch `gh-pages` serviu apenas à primeira publicação.

## Conferência após publicar

- Abrir as sete páginas por URL direta e uma rota inexistente, que deve responder 404.
- Conferir navegação, imagens, filtros do cardápio, reserva demonstrativa e console.
- Confirmar o `noindex` enquanto P-019 e P-020 estiverem pendentes.
- Depois de mudanças em imagens, fontes ou scripts, repetir a medição de [testing.md](testing.md).

## Como voltar à versão anterior

1. No GitHub, abrir o pull request que causou o problema e usar **Revert**. Isso cria um novo pull request que desfaz a mudança.
2. Esperar as verificações e fazer o merge. O site é publicado de novo sem a mudança.

O histórico do Git é o registro das versões. Não reescrever o histórico da `main` nem enviar arquivos de builds diferentes manualmente.

## Limites do GitHub Pages

- Não aplica os cabeçalhos de `vercel.json`: `X-Content-Type-Options`, `X-Frame-Options`, `frame-ancestors`, `Referrer-Policy`, `Permissions-Policy` e `Cross-Origin-Opener-Policy`. A CSP em `meta` continua ativa.
- O cache dos arquivos é de 10 minutos. A regra de um ano para `/assets` só vale na Vercel.
- Oferece HTTPS, redirecionamento de HTTP e HSTS próprios.

## Antes de liberar os buscadores

1. Aprovar o endereço (P-019) e as rotas indexáveis (P-020).
2. Configurar `VITE_SITE_URL`, conforme [seo.md](seo.md). O valor aceita somente a origem; em um endereço com pasta, como o do GitHub Pages, o código precisa ser adaptado antes.
3. Validar canonical, sitemap, robots e cartão social no endereço final.
4. Verificar a propriedade no Search Console e enviar o sitemap.

## Dependências

O Dependabot abre, uma vez por mês, pull requests com atualizações de pacotes e de GitHub Actions. Nenhuma atualização entra sem as verificações e a aprovação do responsável.
