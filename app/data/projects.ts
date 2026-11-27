import { projects as existingProjects, type Project as ExistingProject } from "./home";

export type CaseStudy = ExistingProject & {
  year: number | null;
  context: string;
  objective: string;
  approach: string;
  solution: string;
  focus: readonly string[];
};

const details: Record<string, Omit<CaseStudy, keyof ExistingProject>> = {
  "ana-dias": {
    year: null,
    context: "Uma presença digital dedicada à reflexoterapia e à saúde integrativa, com espaço para apresentar a profissional e seu trabalho.",
    objective: "Organizar a apresentação do atendimento e facilitar o caminho entre conhecer o trabalho e iniciar uma conversa.",
    approach: "Tons suaves, imagens amplas e uma hierarquia tranquila aproximam o conteúdo da experiência de acolhimento da marca.",
    solution: "Um website institucional com apresentação profissional, informações sobre o trabalho terapêutico e acesso aos canais de contato.",
    focus: ["Clareza de conteúdo", "Linguagem acolhedora", "Navegação responsiva"],
  },
  "kleber-moreira": {
    year: null,
    context: "A apresentação digital de um trabalho de psicanálise e terapia pede uma linguagem serena e informações fáceis de encontrar.",
    objective: "Apresentar o profissional e sua proposta de atendimento em uma experiência direta, que respeite o tempo de quem procura cuidado.",
    approach: "Uma composição editorial com cores contidas, tipografia legível e espaço entre os conteúdos valoriza a leitura.",
    solution: "Um website para apresentar o trabalho de Kleber Moreira, contextualizar o atendimento e facilitar o primeiro contato.",
    focus: ["Hierarquia editorial", "Leitura confortável", "Contato acessível"],
  },
  "ely-oliveira": {
    year: null,
    context: "Terapia e desenvolvimento humano apresentados por meio de uma experiência que combina proximidade e clareza.",
    objective: "Dar espaço à identidade da profissional e organizar as informações necessárias para conhecer sua atuação.",
    approach: "A direção visual utiliza tons quentes, uma composição intimista e imagens que acompanham a narrativa da página.",
    solution: "Uma presença institucional com apresentação da profissional, conteúdo sobre sua atuação e caminhos de contato em desktop e celular.",
    focus: ["Personalidade visual", "Narrativa da marca", "Experiência mobile"],
  },
  "brava-spa": {
    year: null,
    context: "A experiência de um spa urbano traduzida para um ambiente digital de bem-estar e cuidado.",
    objective: "Apresentar a atmosfera da marca e permitir que o visitante explore a proposta do espaço com tranquilidade.",
    approach: "Verde profundo, imagens com protagonismo e contrastes suaves dão continuidade à identidade do spa na tela.",
    solution: "Uma experiência de apresentação da Brava Spa, com composição visual que funciona em telas amplas e dispositivos móveis.",
    focus: ["Direção de arte", "Imagens em destaque", "Adaptação entre telas"],
  },
  "cabanas-do-rio": {
    year: null,
    context: "A Cabanas do Rio oferece hospedagem em meio à natureza em Alfredo Wagner, Santa Catarina. O site apresenta o lugar e a experiência de estadia.",
    objective: "Apresentar as cabanas, a atmosfera da estadia e os caminhos para conhecer a localização e iniciar uma reserva.",
    approach: "Fotografias da natureza, tons minerais e tipografia editorial dão espaço à paisagem, com uma composição própria para cada tamanho de tela.",
    solution: "Um website de apresentação da hospedagem e de sua experiência, com informações sobre as cabanas e navegação adaptada ao celular.",
    focus: ["Fotografia e atmosfera", "Experiência de hospedagem", "Composição responsiva"],
  },
  joacylanny: {
    year: null,
    context: "Joacylanny apresenta sua atuação como psicóloga e psicanalista e oferece um caminho para conhecer sua abordagem antes do primeiro contato.",
    objective: "Explicar como funciona o atendimento e deixar o agendamento fácil de encontrar.",
    approach: "Tons quentes, tipografia editorial e uma fotografia de formas arquitetônicas dão espaço ao texto de apresentação.",
    solution: "Em telas amplas, texto e fotografia aparecem lado a lado. No celular, o botão de agendamento aparece antes da imagem.",
    focus: ["Site para psicóloga", "Apresentação do atendimento", "Agendamento"],
  },
  "thiemi-zanluca": {
    year: null,
    context: "Thiemi apresenta seu trabalho com terapias integrativas, incluindo técnicas manuais, e reúne as experiências oferecidas em seu site profissional.",
    objective: "Dar visibilidade aos atendimentos e facilitar a escolha do próximo passo, da descoberta dos serviços ao agendamento.",
    approach: "Uma fotografia da profissional, tons de verde e elementos botânicos trazem a identidade do atendimento para o site.",
    solution: "A página inicial dá acesso às opções de cuidado e ao agendamento. No celular, a apresentação e o retrato se reorganizam em uma coluna.",
    focus: ["Site para terapeuta", "Direção visual", "Navegação responsiva"],
  },
};

const orderedProjects = [
  ...existingProjects.filter((project) => project.featured),
  ...existingProjects.filter((project) => !project.featured),
];
export const caseStudies: CaseStudy[] = orderedProjects.map((project) => ({
  ...project,
  ...details[project.slug],
}));

export function getProject(slug: string) {
  return caseStudies.find((project) => project.slug === slug);
}
