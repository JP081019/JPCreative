# Atualização do portfólio — 28 de outubro de 2026

Atualização aplicada sobre a implementação existente. Hero, manifesto, soluções, processo, parceria, contato, navegação e rodapé foram preservados. A Home agora utiliza os componentes existentes `ProjectShowcase` e `InfiniteSlider`, que estavam disponíveis no código, mas não eram renderizados na Home editorial.

[Visualizar a versão local validada](http://localhost:3012).

## Quatro projetos selecionados

| Ordem | Projeto | Situação na vitrine |
| --- | --- | --- |
| 01 | Ana Paula | Selecionado |
| 02 | Kleber Moreira | Selecionado e inicialmente ativo |
| 03 | Ely Oliveira | Selecionado |
| 04 | Cabanas do Rio | Selecionado, substituindo Brava Spa |

Brava Spa continua no registro central, no slider de marcas, na página geral de projetos e no seu case. Seus dados, logo e screenshots foram preservados. O nome de apresentação de Ana Paula foi atualizado, mantendo o slug existente `ana-dias` para preservar a URL do case.

O registro central usa `featured` para identificar os destaques e deriva `featuredProjects` desse registro. `portfolioBrands` representa o histórico mais amplo e aceita marcas que possuem apenas uma logo, sem exigir screenshots, um case ou uma URL inventada. Adicionar projetos futuros consiste principalmente em editar os dados.

## Cabanas do Rio

Categoria: **Hospedagem • Experiência**.

| Arquivo localizado | Dimensões reais | Proporção largura/altura |
| --- | --- | --- |
| `public/Telas/desktop-cabanasdorio.jpeg` | 1600 × 801 | 1,998 |
| `public/Telas/mobile-cabanasdorio.jpeg` | 812 × 1600 | 0,508 |

A extensão foi descoberta nos arquivos existentes, sem presumir PNG. A vitrine usa a captura desktop como mídia principal em telas amplas, com a captura mobile sobreposta discretamente. Em telas até 1024px, a captura mobile é a mídia principal e conserva sua proporção vertical. As molduras são discretas, sem reprodução de dispositivos físicos.

O painel inativo usa a captura desktop como fundo, com suas cores e fotografia originais e um overlay para leitura. Nenhum filtro de grayscale, dessaturação ou recoloração foi aplicado.

Foi acrescentado o case `/projetos/cabanas-do-rio`, aproveitando o template existente. Não foram inventados ano ou resultados comerciais.

## Marcas encontradas e links cadastrados

Foram identificadas sete logos reais em `public/Logo`. Os arquivos da própria JP Creative, o guia de identidade, favicon, retrato e screenshots não entram no slider.

| Marca | Logo original | URL cadastrada |
| --- | --- | --- |
| Ana Paula | `Logo - Anadias_Terapeuta.jpeg` | [anadiasreflexoterapia.com.br](https://www.anadiasreflexoterapia.com.br/) |
| Kleber Moreira | `logo-kleber.jpeg` | [psicanalistaklebermoreira.com.br](https://www.psicanalistaklebermoreira.com.br/) |
| Ely Oliveira | `Logo - Ely Transparente.jpeg` | [terapiaely.com.br](https://www.terapiaely.com.br/) |
| Brava Spa | `Logo - Brava_Spa_Urbano.png` | [brava-spa.vercel.app](https://brava-spa.vercel.app/) |
| Cabanas do Rio | `Logo-Cabanas_do_Rio.png` | [cabanasdorio.com.br](https://cabanasdorio.com.br/) |
| Injoy | `Logo - Injoy.jpeg` | Sem URL cadastrada; logo sem link |
| Luciana Estruque | `logo - transparente.jpeg` | Sem URL cadastrada; logo sem link |

As cinco URLs já conhecidas foram preservadas ou cadastradas conforme o pedido. Todos os links do slider abrem em nova aba com `target="_blank"`, `rel="noopener noreferrer"` e `aria-label="Visitar site de [nome]"`.

O link de Cabanas foi acessado em navegador: respondeu **HTTP 200**, redirecionando de `https://cabanasdorio.com.br/` para `https://www.cabanasdorio.com.br/`. O título observado foi “Cabanas do Rio | Hospedagem em Alfredo Wagner - SC”. Não foi enviada reserva ou mensagem. Os outros links foram verificados quanto à configuração no site; não foi realizada auditoria dos websites externos.

## Faixa de marcas

Copy aplicada: **Marcas & projetos / Identidades diferentes. / Soluções pensadas para cada realidade.**

- Sete marcas em slots consistentes, com imagens proporcionais, `object-fit: contain`, cores originais e opacidade integral.
- Movimento linear de 56 segundos para sete marcas, com duas cópias de largura idêntica para o loop.
- Desaceleração ao passar o mouse e botão para pausar ou retomar o movimento.
- Ao navegar pelas logos por teclado, a faixa fica estática e permite rolagem interna para manter o link focado visível.
- A cópia decorativa não duplica links na ordem de tabulação.
- Movimento reduzido desativa a animação e permite explorar a faixa manualmente.

## Arquivos alterados

| Arquivo | Alteração |
| --- | --- |
| `app/data/home.ts` | Cabanas, nome Ana Paula, identificação dos destaques e histórico de sete marcas. |
| `app/data/projects.ts` | Case Cabanas e ordenação derivada da curadoria, mantendo Brava. |
| `app/page.tsx` | Conexão da vitrine interativa e inclusão da faixa de marcas na área do portfólio. |
| `app/components/ProjectShowcase.tsx` | Kleber inicialmente ativo, painéis por teclado, isolamento dos painéis inativos e setas funcionais. Depoimentos não confirmados continuam fora da exibição. |
| `app/components/InfiniteSlider.tsx` | Slots proporcionais, links corretos, pausa, foco e cópia decorativa sem links. |
| `app/globals.css` | Estilos restritos à vitrine e ao histórico de marcas, com versões desktop/mobile e movimento reduzido. |
| `scripts/verify-portfolio.mjs` | Verificação específica da curadoria, assets, logos, links e interações. |
| `scripts/verify-site.mjs` | Inclusão do novo case, sitemap atualizado e tratamento de overflow interno intencional do slider. |
| `README.md` | Estrutura de dados e referência à atualização. |
| `docs/LANCAMENTO.md` | Referência ao estado atualizado, preservando o registro inicial. |
| `docs/ATUALIZACAO_PORTFOLIO.md` | Este relatório. |

As remoções de arquivos e as trocas de extensão que já estavam no diretório antes desta atualização foram preservadas. Nenhum asset de Brava foi apagado. Não foram adicionadas dependências.

## Verificações executadas

| Verificação | Resultado |
| --- | --- |
| ESLint | Aprovado: aplicação, configuração e scripts. |
| Build de produção Next.js 16.4.2 | Aprovado, incluindo TypeScript e 21 entradas estáticas. |
| Teste específico do portfólio | Aprovado: quatro destaques na ordem solicitada e Kleber inicialmente ativo. |
| Cabanas desktop/mobile | Aprovado: arquivos corretos, overlay mobile, preview colorido e mídia vertical no mobile. |
| Sete logos | Aprovado: Brava e Injoy presentes, cores originais, proporções preservadas e nenhuma URL inventada. |
| Slider | Aprovado: duração, grupos de mesma largura, pausa/retomada e navegação por teclado. |
| Layout mobile | Aprovado em 320, 390, 768 e 1024px; sem overflow horizontal da página. |
| Site completo | Aprovado: 14 páginas e 49 combinações de rota/tamanho. |
| Axe | Zero violações detectadas nas regras automatizadas selecionadas. Não equivale a certificação integral de acessibilidade. |
| Execução no navegador | Nenhum erro detectado. |
| URL pública de Cabanas | HTTP 200, com redirecionamento para `www`. |

As capturas desktop, mobile e da faixa foram inspecionadas visualmente. Resultados detalhados e imagens ficam em `.qa/portfolio-verification.json`, `.qa/verification.json`, `.qa/portfolio-desktop.png`, `.qa/cabanas-mobile.png` e `.qa/portfolio-brands.png`.

Não houve deploy. As pendências de lançamento registradas anteriormente, como a entrega do formulário e a revisão jurídica, não foram alteradas por esta atualização.
