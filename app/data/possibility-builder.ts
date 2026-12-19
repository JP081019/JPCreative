export type ProjectType = "website" | "system" | "application" | "undecided";
export type Option = { id: string; label: string; icon: string };
export const projects: Record<ProjectType, { label: string; icon: string; description: string; goals: Option[]; features: Option[] }> = {
  "website": {
    "label": "Site",
    "icon": "window",
    "description": "Apresente seu trabalho, fortaleça sua presença digital ou venda pela internet.",
    "goals": [
      {
        "id": "clientes",
        "label": "Atrair novos clientes",
        "icon": "people"
      },
      {
        "id": "apresentar-meus-servicos",
        "label": "Apresentar meus serviços",
        "icon": "window"
      },
      {
        "id": "fortalecer-minha-presenca-digital",
        "label": "Fortalecer minha presença digital",
        "icon": "grid"
      },
      {
        "id": "vender-produtos-pela-internet",
        "label": "Vender produtos pela internet",
        "icon": "cart3"
      },
      {
        "id": "agenda",
        "label": "Receber agendamentos",
        "icon": "calendar-check"
      },
      {
        "id": "outro-objetivo",
        "label": "Outro objetivo",
        "icon": "plus"
      }
    ],
    "features": [
      {
        "label": "Integração com WhatsApp",
        "icon": "whatsapp",
        "id": "integracao-com-whatsapp"
      },
      {
        "label": "Formulário de contato",
        "icon": "envelope",
        "id": "formulario-de-contato"
      },
      {
        "label": "Agendamento online",
        "icon": "calendar-check",
        "id": "agenda"
      },
      {
        "label": "Blog e conteúdo",
        "icon": "journal-text",
        "id": "blog-e-conteudo"
      },
      {
        "label": "Loja virtual",
        "icon": "cart3",
        "id": "loja-virtual"
      },
      {
        "label": "Pagamentos online",
        "icon": "credit-card",
        "id": "pagamentos-online"
      },
      {
        "label": "Área de clientes",
        "icon": "people",
        "id": "area-de-clientes"
      },
      {
        "label": "Painel administrativo",
        "icon": "grid",
        "id": "painel-administrativo"
      },
      {
        "label": "Cadastro e login",
        "icon": "person-check",
        "id": "cadastro-e-login"
      },
      {
        "label": "Otimização para o Google",
        "icon": "search",
        "id": "otimizacao-para-o-google"
      }
    ]
  },
  "system": {
    "label": "Sistema",
    "icon": "grid-1x2",
    "description": "Organize processos, automatize tarefas e facilite a gestão do seu negócio.",
    "goals": [
      {
        "id": "negocio",
        "label": "Organizar meu negócio",
        "icon": "people"
      },
      {
        "id": "automacao",
        "label": "Automatizar tarefas",
        "icon": "window"
      },
      {
        "id": "gerenciar-informacoes",
        "label": "Gerenciar informações",
        "icon": "grid"
      },
      {
        "id": "agenda",
        "label": "Controlar agendamentos",
        "icon": "cart3"
      },
      {
        "id": "acompanhar-resultados",
        "label": "Acompanhar resultados",
        "icon": "calendar-check"
      },
      {
        "id": "outro-objetivo",
        "label": "Outro objetivo",
        "icon": "plus"
      }
    ],
    "features": [
      {
        "label": "Cadastro e login",
        "icon": "person-check",
        "id": "cadastro-e-login"
      },
      {
        "label": "Gestão de clientes",
        "icon": "people",
        "id": "gestao-de-clientes"
      },
      {
        "label": "Agendamento online",
        "icon": "calendar-check",
        "id": "agenda"
      },
      {
        "label": "Painel administrativo",
        "icon": "grid",
        "id": "painel-administrativo"
      },
      {
        "label": "Relatórios e indicadores",
        "icon": "bar-chart",
        "id": "relatorios"
      },
      {
        "label": "Gestão de informações",
        "icon": "database",
        "id": "dados"
      },
      {
        "label": "Automação de tarefas",
        "icon": "lightning-charge",
        "id": "automacao"
      },
      {
        "label": "Pagamentos online",
        "icon": "credit-card",
        "id": "pagamentos-online"
      },
      {
        "label": "Notificações",
        "icon": "bell",
        "id": "notificacoes"
      },
      {
        "label": "Integração com WhatsApp",
        "icon": "whatsapp",
        "id": "integracao-com-whatsapp"
      }
    ]
  },
  "application": {
    "label": "Aplicativo",
    "icon": "phone",
    "description": "Transforme uma ideia em uma experiência digital para dispositivos móveis.",
    "goals": [
      {
        "id": "oferecer-um-servico",
        "label": "Oferecer um serviço",
        "icon": "people"
      },
      {
        "id": "criar-uma-experiencia-digital",
        "label": "Criar uma experiência digital",
        "icon": "window"
      },
      {
        "id": "facilitar-uma-atividade",
        "label": "Facilitar uma atividade",
        "icon": "grid"
      },
      {
        "id": "conectar-pessoas",
        "label": "Conectar pessoas",
        "icon": "cart3"
      },
      {
        "id": "explorar-uma-nova-ideia",
        "label": "Explorar uma nova ideia",
        "icon": "calendar-check"
      },
      {
        "id": "outro-objetivo",
        "label": "Outro objetivo",
        "icon": "plus"
      }
    ],
    "features": [
      {
        "label": "Cadastro e login",
        "icon": "person-check",
        "id": "cadastro-e-login"
      },
      {
        "label": "Perfil de usuário",
        "icon": "person-circle",
        "id": "perfil-de-usuario"
      },
      {
        "label": "Agendamento",
        "icon": "calendar-check",
        "id": "agenda"
      },
      {
        "label": "Pagamentos online",
        "icon": "credit-card",
        "id": "pagamentos-online"
      },
      {
        "label": "Notificações",
        "icon": "bell",
        "id": "notificacoes"
      },
      {
        "label": "Catálogo de produtos",
        "icon": "bag",
        "id": "catalogo-de-produtos"
      },
      {
        "label": "Área de clientes",
        "icon": "people",
        "id": "area-de-clientes"
      },
      {
        "label": "Localização e mapas",
        "icon": "geo-alt",
        "id": "localizacao-e-mapas"
      },
      {
        "label": "Relatórios",
        "icon": "bar-chart",
        "id": "relatorios"
      },
      {
        "label": "Integração com WhatsApp",
        "icon": "whatsapp",
        "id": "integracao-com-whatsapp"
      }
    ]
  },
  "undecided": {
    "label": "Ainda não sei",
    "icon": "lightbulb",
    "description": "Tenho uma ideia ou necessidade, mas preciso de orientação.",
    "goals": [
      {
        "id": "clientes",
        "label": "Atrair mais clientes",
        "icon": "people"
      },
      {
        "id": "negocio",
        "label": "Melhorar meu negócio",
        "icon": "window"
      },
      {
        "id": "economizar-tempo",
        "label": "Economizar tempo",
        "icon": "grid"
      },
      {
        "id": "resolver-um-problema",
        "label": "Resolver um problema",
        "icon": "cart3"
      },
      {
        "id": "tirar-uma-ideia-do-papel",
        "label": "Tirar uma ideia do papel",
        "icon": "calendar-check"
      },
      {
        "id": "preciso-de-ajuda-para-definir",
        "label": "Preciso de ajuda para definir",
        "icon": "plus"
      }
    ],
    "features": [
      {
        "label": "Receber contatos",
        "icon": "envelope",
        "id": "receber-contatos"
      },
      {
        "label": "Organizar informações",
        "icon": "database",
        "id": "dados"
      },
      {
        "label": "Receber agendamentos",
        "icon": "calendar-check",
        "id": "agenda"
      },
      {
        "label": "Vender produtos ou serviços",
        "icon": "cart3",
        "id": "vender-produtos-ou-servicos"
      },
      {
        "label": "Automatizar atividades",
        "icon": "lightning-charge",
        "id": "automacao"
      },
      {
        "label": "Facilitar a comunicação",
        "icon": "chat-dots",
        "id": "facilitar-a-comunicacao"
      },
      {
        "label": "Outra necessidade",
        "icon": "plus",
        "id": "outra-necessidade"
      }
    ]
  }
};
export const steps = ["Sua ideia", "Seu objetivo", "Funcionalidades", "Últimos detalhes"] as const;
export const questions = ["O que você gostaria de construir?", "O que você deseja alcançar?", "O que seu projeto precisa?", "Existe algo mais que você imagina?"] as const;
export const hints = ["Não precisa ter certeza. Podemos descobrir juntos.", "Escolha os objetivos que fazem sentido para você.", "Selecione o que considera importante. Podemos definir os detalhes juntos depois.", "Conte um pouco sobre sua ideia, seu negócio ou o problema que gostaria de resolver."] as const;
export type Configuration = { type: ProjectType | null; goals: string[]; features: string[]; guidance: boolean; custom: string; notes: string };
export const empty: Configuration = { type: null, goals: [], features: [], guidance: false, custom: "", notes: "" };
export function reconcile(config: Configuration, type: ProjectType): Configuration {
  const { goals, features } = projects[type];
  const keptGoals = config.goals.filter(id => goals.some(option => option.id === id));
  return { ...config, type, goals: keptGoals, features: config.features.filter(id => features.some(option => option.id === id)), custom: keptGoals.includes("outro-objetivo") ? config.custom : "" };
}
export function buildWhatsAppMessage(solution: string, goals: string[], features: string[], guidance: boolean, notes: string) {
  const list = (items: string[]) => items.map(item => "- " + item).join("\n");
  return [
    "Olá, João Pedro! Tudo bem?", "Estava explorando o site da JP Creative e montei uma ideia de projeto.", "*MINHA IDEIA*",
    "*Solução:*\n" + solution, "*Objetivos:*\n" + (list(goals) || "Gostaria de definir durante nossa conversa."),
    "*Funcionalidades:*\n" + (list(features) || "Gostaria de definir durante nossa conversa."),
    guidance && "*Orientação:*\nGostaria de receber orientação.",
    notes && "*Observações:*\n" + notes,
    "Gostaria de conversar para entender melhor as possibilidades e receber uma proposta personalizada."
  ].filter(Boolean).join("\n\n");
}
