# JP Creative — execução e lançamento

> Atualização de 28/10/2026: a vitrine da Home passou a usar quatro projetos interativos, acompanhados de um histórico com sete logos. Cabanas do Rio foi adicionado e Brava permanece no histórico. O relato abaixo registra a implementação inicial; consulte o [registro atualizado do portfólio](ATUALIZACAO_PORTFOLIO.md) para a curadoria e os testes atuais.

O briefing mestre de outubro de 2026 substitui a direção visual do checkpoint da sessão 1. A implementação usa Mineral Intelligence, Plus Jakarta Sans e DM Sans, com a headline “Construímos o próximo nível.”.

## Implementação

- Homepage com hero, manifesto, portfólio Feature / Editorial Duo / Split Story, soluções, seis etapas do processo, parceria e CTA.
- Rotas `/projetos`, quatro cases em `/projetos/[slug]`, `/solucoes`, `/sobre` e `/contato`.
- Cabeçalho e rodapé compartilhados; menu mobile com diálogo nativo, Escape, retorno de foco e fechamento ao mudar para desktop. Skip link, foco visível e movimento reduzido.
- Imagens reais e contatos reaproveitados do repositório. Sem datas de projetos, depoimentos, resultados ou identificação empresarial inventados.
- Metadata e canonical por página, Open Graph individual nos cases, imagem de compartilhamento, sitemap, robots e 404.
- Fontes locais servidas por `next/font`; imagens otimizadas por `next/image`; conteúdo em Server Components, com JavaScript de interface concentrado no cabeçalho e formulário.
- Precision Motion em CSS: sequência inicial, geometria leve, feedback de interação e revelação curta dos projetos. Sem bloqueio de scroll ou biblioteca de animação adicional.

## Estado real do contato

O formulário da página inicial e de `/contato` valida nome, serviço e mensagem no navegador. O botão abre um rascunho no número que já estava cadastrado. O visitante confirma o envio no WhatsApp. A página oferece um link para abrir o mesmo rascunho no navegador se a conversa não abrir e mantém o e-mail como outro canal.

O endpoint anterior foi removido. Os campos ficam na memória da página e seguem diretamente ao WhatsApp quando o visitante abre a conversa. A política de privacidade descreve esse fluxo.

## Os 17 requisitos

| Item | Evidência e pendência |
| --- | --- |
| 1. Privacidade | `/privacidade` descreve o tratamento implementado e identifica lacunas. Revisão jurídica e dados do controlador pendentes. |
| 2. Termos | `/termos` distingue uso do site e contratação. Confirmar identificação e contratos. |
| 3. Cookies | `/cookies`; aplicação sem rastreadores, cookies ou armazenamento persistente no navegador. Sem banner artificial. Auditar infraestrutura antes de publicar. |
| 4. Reembolsos | `/reembolsos-e-cancelamentos` sinaliza condições ainda não fornecidas, sem inventar cláusulas. |
| 5. Formulários | Validação local, link para a política de privacidade e confirmação de envio no WhatsApp. |
| 6. Minimização | Sem documentos pessoais, endereço ou campos sensíveis; conteúdo não persistido. Definir retenção das conversas dos canais externos. |
| 7. Rastreamento | Nenhuma ferramenta de analytics/pixel adicionada. Qualquer inclusão futura requer inventário e revisão. |
| 8. Acessibilidade | Semântica, labels, foco, diálogo nativo, movimento reduzido e verificação automatizada; não equivale a certificação WCAG. |
| 9. Alternativas | Imagens informativas descritas; elementos e duplicações decorativos com alternativas vazias. |
| 10. Contraste | Texto usa grafite/branco, tons legíveis de apoio; hover dos botões usa sage com grafite. Validar cenários finais. |
| 11. Teclado | Skip link, menu por teclado, Escape, retorno de foco, links e formulário acessíveis. |
| 12. Avaliações | Depoimentos do acervo anterior não são exibidos sem confirmação de autorização. |
| 13. Promessas | Sem números, garantias de resultado ou promessa universal de criação gratuita. |
| 14. Autoria | Somente materiais fornecidos no projeto. Confirmar licenças e autorizações de divulgação. |
| 15. Empresa | Nome e canais reaproveitados; nenhum CNPJ ou endereço inventado. Confirmar os dados oficiais. |
| 16. LGPD | Fluxo técnico descrito; bases legais, fornecedores, retenção externa e atendimento dos direitos dependem de formalização. |
| 17. Riscos | Páginas preliminares marcadas e em `noindex`. Revisão jurídica, contratual e operacional antes do lançamento. |

Referências consultadas: [direitos dos titulares, ANPD](https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados-1/direito-dos-titulares) e [guia de cookies, ANPD](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_cookies_e_protecao_de_dados_pessoais).

## Segurança e operação

Cabeçalhos CSP, HSTS em produção, `nosniff`, proteção contra frames, Permissions Policy e Referrer Policy configurados em `next.config.ts`. HTTPS e certificados dependem da hospedagem. A CSP permite scripts inline para o HTML estático e a hidratação do Next.js; `unsafe-eval` é permitido apenas no desenvolvimento. Adotar nonces exigiria rever a estratégia de renderização. Não há segredos no cliente.

Antes de publicar: escolher a hospedagem, revisar logs e retenção, validar HTTPS e cabeçalhos nesse ambiente, configurar monitoramento e processo de atualização e formalizar a resposta a incidentes. Nenhum deploy foi autorizado pelo briefing.

## Conteúdo a confirmar

- Identificação empresarial aplicável e responsável pelo tratamento de dados.
- Confirmação dos canais atuais de contato.
- Autorização para divulgação e descrição dos quatro trabalhos; datas reais ainda omitidas.
- Brava Spa usa o endereço de prévia já cadastrado no acervo. Confirmar sua situação antes de apresentá-lo como trabalho finalizado.
- Logo vetorial e versão branca limpa: os arquivos brancos fornecidos apresentam artefatos; a aplicação usa a versão transparente escura aprovada. O favicon extrai o símbolo oficial sem redesenhá-lo.
- Base legal, acessos e retenção das conversas nos canais cadastrados. Analytics depende de configuração autorizada.
- Contratos, cancelamento, reembolso e condições da parceria.
- Revisão de todos os textos dos cases e documentos legais.

## Verificação de outubro

Resultados executados em 22/10/2026, com Next.js 16.4.2:

- ESLint: aprovado, incluindo aplicação, configuração e scripts.
- Build de produção e TypeScript: aprovados; 20 entradas estáticas geradas, incluindo rotas auxiliares.
- Navegador Chrome: 13 páginas com HTTP 200, canonical e imagens válidos; cases com Open Graph individual.
- Responsividade: 46 combinações aprovadas, incluindo todos os dez tamanhos do briefing na homepage e 320/768/1440px nas outras páginas. Sem transbordamento horizontal detectado.
- Interações: menu, Escape, foco, redimensionamento, skip link, validação, preservação dos campos e indisponibilidade de entrega aprovados.
- Endpoint: rejeição de origem e formato indevidos, campos inválidos, spam e tamanho excessivo; limitação de tentativas e HTTP 503 para solicitação válida aprovados.
- Axe: zero violações detectadas nas regras automatizadas selecionadas nas 13 páginas em desktop. Há verificações inconclusivas que exigem revisão humana, sobretudo conteúdo em imagens. Isso não certifica conformidade integral WCAG.
- Console: nenhum erro de execução ou CSP detectado. Respostas 404/503 intencionais foram verificadas separadamente.
- SEO e segurança: sitemap, robots, imagem Open Graph, páginas 404 e cabeçalhos aprovados. Nenhum cookie ou item em localStorage/sessionStorage observado.
- Auditoria de dependências de produção: zero vulnerabilidades reportadas. A auditoria completa mantém cinco alertas altos na cadeia `braces → micromatch → fast-glob → @next/eslint-plugin-next → eslint-config-next`, restrita às ferramentas de desenvolvimento. A sugestão automática restante faria downgrade incompatível do Next ESLint; não foi aplicada. Reavaliar quando houver correção compatível.
- Medição local de produção, Chrome sem limitação de CPU/rede: LCP 556ms em 1440px e 244ms em 390px; CLS 0 em ambos; 141KB de scripts transferidos. Uma medição por tamanho, em contextos novos. INP não foi medido.

O script `scripts/verify-site.mjs` verifica rotas, canonicals, imagens, metadados, JSON-LD, responsividade, navegação, rascunho do WhatsApp, sitemap, robots, cabeçalhos e armazenamento. O teste intercepta o link do WhatsApp para conferir o destino e o conteúdo do rascunho. Requer Playwright, axe-core, um servidor local e Chrome, Edge ou o Chromium do Playwright.

Capturas e resultados ficam em `.qa/`, fora do controle de versão. Metas LCP, INP e CLS precisam de medição representativa no ambiente publicado e em dispositivos reais; uma verificação local não garante métricas de campo. A revisão manual com leitor de tela e dispositivos físicos continua necessária.

## SEO e publicação da atualização de novembro

- A página inicial apresenta a criação de sites profissionais. O portfólio demonstra aplicações para psicologia, terapias e hospedagem, incluindo o projeto de Cabanas do Rio em Alfredo Wagner (SC).
- O sitemap inclui as rotas de Joacylanny e Thiemi. A marcação JSON-LD vincula a JP Creative ao site, aos serviços e aos projetos. O `robots.txt` usa a regra geral para permitir as páginas públicas. Referências sobre descoberta em busca com IA. [Google Search Central](https://developers.google.com/search/docs/appearance/ai-features?hl=pt) e [rastreadores da OpenAI](https://developers.openai.com/api/docs/bots).
- Os termos “criação de sites profissionais”, “site para psicóloga” e “site para terapeuta” refletem serviços e exemplos do portfólio. Os termos regionais, de reformulação, SEO e cardápio digital ficam como hipóteses para avaliar com consultas, impressões, cliques e posição média no Search Console. O projeto não dispunha de dados autorizados para medir esses termos.
- Após publicar, conferir se HTTP e a variante com `www` redirecionam para o host canônico configurado, `https://jpcreative.com.br/`. Confirmar o destino do WhatsApp e testar a abertura do rascunho em um celular e no WhatsApp Web.
- No Google Search Console, abrir a propriedade do domínio ou verificá-la por DNS, se ainda não existir. Enviar `sitemap.xml` no relatório Sitemaps e usar a Inspeção de URL nas páginas novas. [Verificação da propriedade](https://support.google.com/webmasters/answer/9008080?hl=pt-BR) e [envio de sitemap](https://support.google.com/webmasters/answer/7451001?hl=pt-BR).
- No Bing Webmaster Tools, conferir a propriedade e o sitemap. Se a propriedade ainda não tiver sido adicionada, o Bing permite importar a propriedade verificada do Search Console. [Como adicionar e verificar um site no Bing](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b).

## Verificação da atualização de novembro

- Build de produção e TypeScript aprovados no Next.js 16.4.2. ESLint aprovado.
- Chrome validou 16 páginas, 70 combinações de tela e o comportamento do formulário em desktop e mobile. A bateria concluiu sem erros de execução e sem violações detectadas pelas regras automatizadas do axe.
- A vitrine passou na seleção por teclado e na navegação entre os cases. As capturas de Joacylanny e Thiemi foram verificadas em desktop e mobile. Os links externos foram conferidos no HTML. A rede do ambiente impediu confirmar os domínios ao vivo e seus redirecionamentos.
- A simulação do WhatsApp conferiu o número cadastrado, o rascunho com acentos, emoji e quebras de linha e o caminho alternativo. A abertura em um aparelho físico e o recebimento de uma mensagem continuam pendentes.
- Medição local isolada no Chrome, sem limitação de CPU ou rede, registrou LCP de 656 ms em 1440 px e 220 ms em 390 px, com CLS 0 nos dois tamanhos. A verificação de INP e as métricas de campo dependem de dados representativos de uso.
- Mudanças locais na branch `main`, sem commit, push ou deploy.

## Refinamento comercial de dezembro

- A página inicial apresenta criação e modernização de sites, com o CTA de orçamento apontando para o WhatsApp comercial cadastrado. Os links específicos de cada serviço continuam abrindo o formulário com a opção preenchida.
- A galeria estática usa capturas reais e preserva os cases restantes. Brava Spa está identificado como prévia. O case retirado e seus três arquivos públicos foram removidos do build e do sitemap. A documentação histórica permanece no repositório.
- A seção de depoimentos só aparece quando `app/data/testimonials.ts` contém relatos com autorização de publicação.
- Os destinos dos projetos foram conferidos no site local. A disponibilidade dos domínios externos não pôde ser confirmada nesta sessão.

Não remover o `noindex` dos documentos preliminares até sua aprovação. Atualizar o sitemap se eles forem liberados para indexação.

## Reversão

A atualização de dependências permanece na série Next.js 16. O estado anterior de `package.json` e `package-lock.json` está preservado no Git. Uma reversão técnica pode restaurar esses dois arquivos e executar `npm ci`, mas reintroduz os alertas da versão antiga e não deve ser publicada sem nova análise.
