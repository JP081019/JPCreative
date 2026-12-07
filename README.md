# JP Creative

Website institucional em Next.js 16, React 19 e TypeScript, implementado a partir do briefing mestre de outubro de 2026.

## Visualização local

```sh
npm install
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Para verificar a versão de produção:

```sh
npm run build
npm start
```

## Verificações

```sh
npm run lint
npm run build
npm run test:e2e
```

O build inclui TypeScript. O teste de navegador exige um servidor iniciado, Playwright e Chrome/Edge ou o navegador do Playwright. No Codex, o script pode reutilizar o runtime de navegador disponível. Fora dele, disponibilize Playwright no ambiente de desenvolvimento. `TEST_BASE_URL`, `PLAYWRIGHT_MODULE` e `BROWSER_EXECUTABLE` permitem configurar o teste. Os resultados e capturas são salvos em `.qa/`, ignorado pelo Git.

## Conteúdo e estrutura

- `app/data/site.ts`: canais de contato, navegação, serviços e processo.
- `app/data/home.ts`: registro de projetos, cinco destaques e marcas com logo disponível.
- `app/data/projects.ts`: seis estudos de caso, incluindo Joacylanny e Thiemi.
- `app/data/testimonials.ts`: relatos com autorização de publicação. A seção aparece quando há conteúdo autorizado.
- `app/data/legal.ts`: documentos operacionais preliminares.
- `app/components/`: navegação, rodapé, composições editoriais e formulário.
- `app/projetos/[slug]/`: páginas estáticas dos projetos.
- `app/lib/contact.ts`: validação local e preparação da mensagem para o WhatsApp.
- `app/globals.css`: Mineral Intelligence, layouts responsivos e Precision Motion.
- `scripts/verify-site.mjs`: verificação de navegador, contato e SEO.
- `scripts/prepare-brand.mjs`: favicon extraído do símbolo oficial fornecido.

## Antes de publicar

O formulário abre um rascunho no WhatsApp. O visitante revisa e confirma o envio por lá. O e-mail permanece disponível na página de contato. Os documentos jurídicos permanecem preliminares e com `noindex`.

Veja o [registro de implementação e pendências de lançamento](docs/LANCAMENTO.md), incluindo os 17 requisitos, limitações das proteções, autorizações de portfólio e definições jurídicas necessárias. A publicação em produção exige autorização.

O [histórico do portfólio de 28/10/2026](docs/ATUALIZACAO_PORTFOLIO.md) registra a curadoria e as verificações daquela data.
