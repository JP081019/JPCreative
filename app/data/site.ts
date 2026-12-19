const whatsappNumber = "5548996656319";
const quoteMessage = "Olá! Conheci a JP Creative pelo site e gostaria de solicitar um orçamento para um projeto.";

export const site = {
  name: "JP Creative",
  url: "https://jpcreative.com.br",
  email: "joao081019p0edrodasilv@gmail.com",
  whatsappNumber,
  whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(quoteMessage)}`,
  instagram: "https://instagram.com/jpcreative.dev",
  linkedin: "https://www.linkedin.com/in/jo%C3%A3o-pedro-silva-380a1b32a",
  github: "https://github.com/JP081019",
} as const;

export const organizationId = `${site.url}/#organization`;
export const websiteId = `${site.url}/#website`;

export const navigation = [
  { href: "/solucoes", label: "Serviços" },
  { href: "/projetos", label: "Projetos" },
  { href: "/#processo", label: "Processo" },
  { href: "/contato", label: "Contato" },
] as const;

export const services = [
  { id: "1", icon: "window", title: "Criação de site profissional", text: "Apresente sua empresa e seus serviços em um site feito para sua marca, com informações fáceis de encontrar no computador e no celular.", detail: "O projeto reúne organização do conteúdo, design e desenvolvimento responsivo. O escopo define as páginas, os recursos e os canais de contato." },
  { id: "reformulacao", icon: "layout", title: "Redesign e modernização", text: "Atualize a aparência, a navegação e o conteúdo de um site que já existe para acompanhar a fase atual da sua empresa.", detail: "Avaliamos o site atual para identificar o que vale preservar e o que precisa melhorar. A proposta define as mudanças de design, conteúdo e funcionamento." },
  { id: "2", icon: "grid", title: "Experiências digitais", text: "Planeje uma interface sob medida para apresentar informações ou tornar uma tarefa mais fácil para o seu público.", detail: "O projeto parte de uma necessidade específica. Definimos o que a interface deve ajudar o visitante a fazer e como o conteúdo, a navegação e os recursos vão apoiar essa tarefa." },
  { id: "3", icon: "tools", title: "Manutenção e suporte", text: "Mantenha o site funcionando e atualizado com suporte, hospedagem e melhorias conforme o que foi combinado.", detail: "As condições de hospedagem, atualização e suporte são definidas na proposta. As entregas consideram o que o site precisa para continuar útil depois da publicação." },
  { id: "4", icon: "megaphone", title: "Divulgação digital", text: "Organize materiais e ações de comunicação de acordo com o público e a mensagem do seu negócio.", detail: "Canais, entregas e acompanhamento são definidos na proposta, conforme o objetivo de comunicação." },
] as const;

export const processSteps = [
  ["Conversa inicial", "Conhecemos o seu negócio, entendemos quem você quer alcançar e o que o site precisa fazer."],
  ["Planejamento e proposta", "Definimos as páginas, as funcionalidades e as condições do projeto antes de começar."],
  ["Design e desenvolvimento", "Criamos o visual e construímos o site com os recursos acordados para computador e celular."],
  ["Revisão e entrega", "Você revisa o projeto, fazemos os ajustes previstos e validamos o funcionamento antes da publicação."],
] as const;
