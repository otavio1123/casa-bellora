# Publicação

## Onde o site está

| Ambiente             | Endereço                                   | Indexação                          |
| -------------------- | ------------------------------------------ | ---------------------------------- |
| Vercel (produção)    | https://casa-bellora.vercel.app/           | Liberada em quatro páginas (D-018) |
| GitHub Pages (cópia) | https://otavio1123.github.io/casa-bellora/ | Bloqueada                          |

## Como uma mudança chega ao ar

1. Trabalhar em uma branch e executar `npm run check`.
2. Abrir um pull request. O job `quality` repete as verificações.
3. Fazer o merge na `main` com autorização do responsável.
4. O job `publish` de `.github/workflows/ci.yml` gera o build com `BASE_PATH` e publica. Se `quality` falhar, nada é publicado e o site continua na versão anterior.

A Vercel publica a `main` por conta própria, a partir do mesmo merge, e cria um endereço de prévia para cada pull request. A regra **Proteger main** do GitHub só aceita merge com `quality` aprovado, o que protege as duas publicações.

A origem do Pages, nas configurações do repositório, precisa ser **GitHub Actions**. A branch `gh-pages` serviu apenas à primeira publicação.

## Conferência após publicar

- Abrir as sete páginas por URL direta e uma rota inexistente, que deve responder 404.
- Conferir navegação, imagens, filtros do cardápio, reserva demonstrativa e console.
- Confirmar que só as quatro páginas de D-018 aceitam indexação, e que a cópia do GitHub Pages segue `noindex`.
- Depois de mudanças em imagens, fontes ou scripts, repetir a medição de [testing.md](testing.md).

## Como voltar à versão anterior

1. No GitHub, abrir o pull request que causou o problema e usar **Revert**. Isso cria um novo pull request que desfaz a mudança.
2. Esperar as verificações e fazer o merge. O site é publicado de novo sem a mudança.

O histórico do Git é o registro das versões. Não reescrever o histórico da `main` nem enviar arquivos de builds diferentes manualmente.

## Vercel

O projeto `casa-bellora`, no plano Hobby, usa as configurações de `vercel.json`. Conferido em 23/12/2026 no endereço de produção:

- sete páginas com HTTP 200, rota inexistente com 404 e barra final com redirecionamento 308;
- todos os cabeçalhos de `vercel.json` presentes, além do HSTS da própria Vercel;
- `/assets` com cache de um ano e `immutable`; HTML com revalidação.

O plano Hobby é para uso pessoal. O site de um cliente exige outro plano ou outra hospedagem.

## Limites do GitHub Pages

- Não aplica os cabeçalhos de `vercel.json`: `X-Content-Type-Options`, `X-Frame-Options`, `frame-ancestors`, `Referrer-Policy`, `Permissions-Policy` e `Cross-Origin-Opener-Policy`. A CSP em `meta` continua ativa.
- O cache dos arquivos é de 10 minutos. A regra de um ano para `/assets` só vale na Vercel.
- Oferece HTTPS, redirecionamento de HTTP e HSTS próprios.

## Buscadores

`VITE_SITE_URL`, configurada na Vercel somente em Production, libera a indexação e gera canonical, sitemap e imagem social, conforme [seo.md](seo.md). Prévias de pull request não têm a variável e ficam `noindex`.

Para voltar a bloquear, apagar a variável e publicar de novo.

Faltam verificar a propriedade no Search Console, enviar o sitemap e validar o cartão social nas plataformas.

## Dependências

O Dependabot abre, uma vez por mês, pull requests com atualizações de pacotes e de GitHub Actions. Nenhuma atualização entra sem as verificações e a aprovação do responsável.
