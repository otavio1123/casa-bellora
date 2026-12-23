# Casa Bellora — Ristorante Italiano

Site institucional e cardápio digital de um restaurante italiano **fictício**, concebido como projeto de portfólio. A experiência deve combinar narrativa editorial, fotografia gastronômica, descoberta de pratos e uma simulação segura de reserva — sem operação comercial real.

> **Aviso:** Casa Bellora não é um restaurante real. Endereço, cardápio, preços, horários e disponibilidade apresentados no futuro site serão demonstrativos. Reservas não serão enviadas nem armazenadas.

## Estado do projeto

Todas as páginas estão implementadas: início, história, cardápio com busca e categorias, galeria, reserva simulada, contato, políticas e 404. As fotografias são ilustrativas e foram geradas por IA.

**Ver o site:** https://otavio1123.github.io/casa-bellora/

- Escopo do MVP: frontend estático/responsivo.
- Backend, banco de dados, autenticação, pagamentos, delivery e envio real de reservas: fora do escopo.
- Stack: React, TypeScript estrito, Vite, Tailwind CSS, React Router, Lucide, ESLint, Prettier, Vitest e React Testing Library.
- Hospedagem: GitHub Pages, atualizado a cada merge na `main`. Vercel prevista para a versão final.
- Prerender estático: React Router Framework Mode, sem servidor em runtime.

## Como executar

Requer Node.js 24.15 ou superior.

```bash
npm ci
npm run dev
```

Antes de enviar mudanças, execute `npm run check`, que roda formatação, lint, tipos, testes e build. Os demais comandos estão em [testing.md](docs/testing.md).

## Documentação

- [Visão geral](docs/overview.md)
- [Referências e limites de uso](docs/references.md)
- [Requisitos e critérios de aceitação](docs/requirements.md)
- [Arquitetura proposta](docs/architecture.md)
- [Sistema de design](docs/design-system.md)
- [Registro de decisões](docs/decisions.md)
- [Conteúdo e cardápio-base](docs/content.md)
- [Wireframes e jornadas](docs/wireframes.md)
- [Componentes reutilizáveis](docs/components.md)
- [Plano fotográfico](docs/photography.md)
- [Estratégia de testes](docs/testing.md)
- [Roadmap](docs/roadmap.md)
- [Publicação](docs/deployment.md)
- [Segurança e privacidade](docs/security.md)
- [SEO e compartilhamento](docs/seo.md)
- [Ativos e licenças](docs/assets.md)

## Princípios

1. Identidade própria; referências servem para estudo, não para reprodução.
2. Conteúdo fictício sempre identificado de forma clara.
3. Acessibilidade, desempenho, privacidade e responsividade fazem parte da definição de pronto.
4. Dependências só entram quando resolvem uma necessidade concreta.
5. Dados de cardápio ficam separados da apresentação e são validados localmente.

## Próximo marco

Validar o site publicado e decidir o endereço definitivo, conforme o [roadmap](docs/roadmap.md). Em produção, configurar `VITE_SITE_URL` como explicado em [SEO](docs/seo.md).

## Licença

Nenhuma licença para o código ou para os ativos deste repositório foi definida até o momento. A ausência de um arquivo `LICENSE` significa que não se deve presumir permissão de reutilização. Consulte [assets.md](docs/assets.md) antes de adicionar recursos de terceiros.
