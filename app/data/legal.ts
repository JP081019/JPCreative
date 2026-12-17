export type LegalDocument = { path: string; title: string; description: string; notice: string; sections: { title: string; paragraphs: string[] }[] };

export const legalDocuments: Record<"privacy" | "terms" | "cookies" | "cancellations", LegalDocument> = {
  privacy: {
    path: "/privacidade", title: "Política de privacidade.", description: "Como esta versão do website utiliza dados e quais informações ainda precisam ser confirmadas antes do lançamento.",
    notice: "Versão preliminar para revisão. A identificação jurídica do controlador, os fornecedores de produção, as bases legais e os prazos operacionais de retenção ainda precisam ser confirmados. Este aviso descreve a implementação atual; não representa uma declaração de conformidade integral.",
    sections: [
      { title: "Quem apresenta este website", paragraphs: ["O website apresenta a JP Creative e seus projetos. O contato atualmente cadastrado é joao081019p0edrodasilv@gmail.com. A identificação empresarial aplicável e o responsável formal pelo tratamento de dados serão confirmados antes da publicação definitiva."] },
      { title: "Informações de navegação", paragraphs: ["O carregamento de páginas e imagens envolve informações técnicas de conexão. A aplicação não inclui analytics, pixels publicitários, gravação de sessões ou criação de perfis de visitantes. Fontes e imagens são servidas pelo próprio website.", "O serviço de hospedagem poderá tratar registros técnicos. Fornecedor, localização do tratamento, eventuais transferências e retenção desses registros devem ser identificados e revisados antes do lançamento."] },
      { title: "Formulário de contato", paragraphs: ["O formulário usa nome, serviço desejado e mensagem para montar um rascunho no navegador. Ao clicar em Enviar pelo WhatsApp, o conteúdo é incluído no link que abre a conversa no WhatsApp. Você pode revisar o rascunho antes de confirmar o envio no WhatsApp.", "O formulário mantém os campos na memória da página enquanto ela estiver aberta. Evite incluir documentos ou informações sensíveis."] },
      { title: "Contato por outros canais", paragraphs: ["Ao escolher WhatsApp, e-mail ou uma rede social, você utiliza um serviço externo sujeito às respectivas condições. Os dados que você decidir enviar serão utilizados para compreender e responder à sua solicitação. Não há adesão automática a listas de marketing pelo website.", "As bases legais para atendimento pré-contratual, proteção da aplicação e eventual execução contratual precisam ser formalizadas conforme a operação real. Não utilizamos um aceite genérico como condição para navegar ou preencher os campos."] },
      { title: "Retenção e acesso", paragraphs: ["Os prazos de guarda de conversas enviadas por e-mail ou WhatsApp, as pessoas com acesso e os procedimentos de eliminação ainda dependem de definição operacional e revisão jurídica."] },
      { title: "Direitos e solicitações", paragraphs: ["Você pode solicitar informações sobre o tratamento, acesso, correção e os demais direitos aplicáveis previstos na LGPD. Use o canal de e-mail indicado nesta página para que sua solicitação seja encaminhada ao responsável. A identidade poderá ser verificada de forma proporcional ao pedido.", "Consulte as orientações oficiais da ANPD para conhecer os direitos dos titulares. O procedimento interno de atendimento e os responsáveis ainda precisam ser formalizados."] },
      { title: "Segurança e mudanças", paragraphs: ["O formulário valida os campos no navegador. O site inclui cabeçalhos de segurança e a publicação deve utilizar HTTPS.", "Mudanças na forma de tratar dados exigem revisão deste aviso."] },
    ],
  },
  terms: {
    path: "/termos", title: "Termos de uso.", description: "Informações sobre a utilização do website institucional da JP Creative.",
    notice: "Texto preliminar sujeito à revisão jurídica e à confirmação da identificação empresarial. Estes termos tratam do uso do website. A contratação de serviços depende de proposta e contrato próprios.",
    sections: [
      { title: "Finalidade do website", paragraphs: ["Este website apresenta a JP Creative, suas soluções e uma seleção de projetos. As informações permitem conhecer o trabalho e iniciar uma conversa sobre necessidades específicas."] },
      { title: "Propostas e contratação", paragraphs: ["A navegação ou o envio de uma mensagem não conclui uma contratação. Valores, escopo, prazos, responsabilidades, manutenção, hospedagem e suporte são definidos na proposta e no contrato aplicáveis.", "O modelo de parceria sem cobrança inicial de criação depende de avaliação e condições contratadas. Não se trata de uma oferta universal nem de promessa de serviços ilimitados."] },
      { title: "Uso responsável", paragraphs: ["Utilize os canais de contato para solicitações legítimas. Não tente comprometer o funcionamento do website, enviar conteúdo malicioso, realizar envios automatizados abusivos ou acessar informações sem autorização."] },
      { title: "Conteúdo e autoria", paragraphs: ["Marcas, imagens e materiais apresentados possuem titulares próprios. A presença de um material no portfólio não transfere direitos de uso a visitantes. Solicitações sobre autoria ou uso de conteúdo podem ser feitas pelo canal de contato.", "A autorização de divulgação de cada projeto e a titularidade dos materiais devem ser verificadas pela JP Creative antes do lançamento definitivo."] },
      { title: "Sites e serviços externos", paragraphs: ["Links para projetos, redes sociais, e-mail e WhatsApp levam a ambientes com políticas e funcionamento próprios. O conteúdo de um website externo pode mudar após a criação das capturas apresentadas no portfólio."] },
      { title: "Disponibilidade e informações", paragraphs: ["O website pode passar por manutenção e atualizações. Não há promessa de disponibilidade ininterrupta nem de resultados comerciais, faturamento ou posicionamento em mecanismos de busca.", "As condições específicas de prestação de serviços não são substituídas por este documento. Nenhuma disposição pretende afastar direitos legalmente aplicáveis."] },
    ],
  },
  cookies: {
    path: "/cookies", title: "Ei, que tal um cookie? 🍪", description: "O que esta versão utiliza no navegador e como tratamos ferramentas de rastreamento.",
    notice: "Não são os de chocolate! Este site não usa cookies de publicidade ou de análise de visitas e não salva preferências no navegador. Por isso, não há cookies opcionais para você escolher aqui.",
    sections: [
      { title: "O que está implementado", paragraphs: ["Não há scripts de rastreamento, pixels, anúncios ou ferramentas de análise de audiência no código do website. As fontes são hospedadas junto à aplicação. Não há conteúdo de redes sociais incorporado que seja carregado automaticamente.", "O conteúdo digitado no formulário permanece na memória da página enquanto ela estiver aberta. A aplicação não o grava em cookies, localStorage ou sessionStorage."] },
      { title: "Por que não há um banner", paragraphs: ["Não há categorias opcionais de cookies ou rastreadores a autorizar nesta implementação. Por isso, o website não apresenta um banner artificial de consentimento nem um botão de preferências sem função.", "Se ferramentas opcionais forem adicionadas, suas finalidades, fornecedores e bases legais deverão ser definidos antes da ativação. Quando houver tratamento baseado em consentimento, o mecanismo deverá permitir aceitar, rejeitar os opcionais e rever a escolha."] },
      { title: "Links externos", paragraphs: ["Serviços acessados por links, como WhatsApp, Instagram e websites dos projetos, podem utilizar suas próprias tecnologias de armazenamento. O acesso acontece quando você decide seguir esses links."] },
      { title: "Verificação antes da publicação", paragraphs: ["É necessário conferir os cookies e registros eventualmente adicionados pela hospedagem, proteção de tráfego ou futuras integrações. Este documento deve ser atualizado para refletir o ambiente efetivamente publicado."] },
    ],
  },
  cancellations: {
    path: "/reembolsos-e-cancelamentos", title: "Cancelamentos e reembolsos.", description: "Como consultar as condições aplicáveis à sua contratação com a JP Creative.",
    notice: "As condições comerciais ainda precisam ser fornecidas e revisadas juridicamente. Esta página não estabelece prazos, multas, valores ou hipóteses de reembolso que não foram confirmados.",
    sections: [
      { title: "Condições de cada serviço", paragraphs: ["Os serviços da JP Creative são definidos por proposta e contrato. Condições de encerramento, eventuais reembolsos e responsabilidades precisam ser consultadas nos documentos específicos da contratação, respeitados os direitos legalmente aplicáveis."] },
      { title: "Como solicitar informações", paragraphs: ["Entre em contato pelo e-mail cadastrado no website e informe o serviço e a solicitação. Evite enviar documentos pessoais ou dados sensíveis sem necessidade. A solicitação será analisada conforme a relação contratual aplicável."] },
      { title: "Pontos que precisam ser definidos", paragraphs: ["Antes do lançamento, devem ser confirmados os procedimentos de cancelamento, tratamento de valores pagos, transição de hospedagem, entrega de arquivos, titularidade de domínio, encerramento de suporte e eventuais obrigações remanescentes.", "O modelo de parceria não implica automaticamente isenção de qualquer cobrança de encerramento ou direito de reembolso. Essas condições não podem ser inferidas do material de apresentação e devem ser esclarecidas em contrato."] },
    ],
  },
};
