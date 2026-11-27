import type { StaticImageData } from "next/image";
import logoAna from "../../public/Logos - clientes/Logo - Anadias_Terapeuta.jpeg";
import logoBrava from "../../public/Logos - clientes/Logo - Brava_Spa_Urbano.png";
import logoEly from "../../public/Logos - clientes/Logo - Ely Transparente.jpeg";
import logoKleber from "../../public/Logos - clientes/logo-kleber.jpeg";
import logoCabanas from "../../public/Logos - clientes/Logo-Cabanas_do_Rio.png";
import logoInjoy from "../../public/Logos - clientes/Logo - Injoy.jpeg";
import logoLuciana from "../../public/Logos - clientes/logo - transparente.jpeg";
import desktopAna from "../../public/Telas/desktop-anapaula.png";
import desktopBrava from "../../public/Telas/desktop-brava.png";
import desktopEly from "../../public/Telas/desktop-ely.png";
import desktopKleber from "../../public/Telas/desktop-kleber.png";
import mobileAna from "../../public/Telas/mobile-anapaula.png";
import mobileBrava from "../../public/Telas/mobile-brava.png";
import mobileEly from "../../public/Telas/mobile-ely.png";
import mobileKleber from "../../public/Telas/mobile-kleber.png";
import desktopCabanas from "../../public/Telas/desktop-cabanasdorio.jpeg";
import mobileCabanas from "../../public/Telas/mobile-cabanasdorio.jpeg";
import desktopJoacylanny from "../../public/Telas/desktop-joacylanny.png";
import mobileJoacylanny from "../../public/Telas/mobile-joacylanny.png";
import desktopThiemi from "../../public/Telas/desktop-thiemi.png";
import mobileThiemi from "../../public/Telas/mobile-thiemi.png";

export type Project = {
  slug: string;
  name: string;
  featured: boolean;
  category: string;
  description: string;
  url: string;
  logo?: StaticImageData;
  desktopScreenshot: StaticImageData;
  mobileScreenshot: StaticImageData;
  showBothOnMobile?: boolean;
  quote?: string;
  theme: {
    frame: string;
    canvas: string;
    ink: string;
    accent: string;
  };
};

export const projects: Project[] = [
  {
    slug: "ana-dias",
    name: "Ana Paula",
    featured: true,
    category: "Reflexoterapia / Saúde integrativa",
    description: "Clareza e acolhimento para aproximar pessoas de um trabalho terapêutico.",
    url: "https://www.anadiasreflexoterapia.com.br/",
    logo: logoAna,
    desktopScreenshot: desktopAna,
    mobileScreenshot: mobileAna,
    quote: "As ideias e mudanças têm dado cada vez mais vida ao meu site.",
    theme: { frame: "#c2d8d0", canvas: "#edf4f1", ink: "#345f55", accent: "#69a895" },
  },
  {
    slug: "kleber-moreira",
    name: "Kleber Moreira",
    featured: true,
    category: "Psicanálise / Terapia",
    description: "Uma presença serena e segura para apresentar escuta, cuidado e acompanhamento.",
    url: "https://www.psicanalistaklebermoreira.com.br/",
    logo: logoKleber,
    desktopScreenshot: desktopKleber,
    mobileScreenshot: mobileKleber,
    quote: "Gostei muito do seu trabalho e de como foi feito.",
    theme: { frame: "#d9d6ce", canvas: "#f2f0e8", ink: "#27312c", accent: "#7a8979" },
  },
  {
    slug: "ely-oliveira",
    name: "Ely Oliveira",
    featured: true,
    category: "Terapia / Desenvolvimento humano",
    description: "Uma experiência sensível e direta, construída para gerar identificação e confiança.",
    url: "https://www.terapiaely.com.br/",
    logo: logoEly,
    desktopScreenshot: desktopEly,
    mobileScreenshot: mobileEly,
    quote: "Só tenho a agradecer por todo o carinho e cuidado durante o processo.",
    theme: { frame: "#dad7cf", canvas: "#f5f0e9", ink: "#563f37", accent: "#c59c8c" },
  },
  {
    slug: "brava-spa",
    name: "Brava Spa",
    featured: false,
    category: "Spa urbano / Bem-estar",
    description: "Sofisticação tranquila para traduzir a experiência da marca no ambiente digital.",
    url: "https://brava-spa.vercel.app/",
    logo: logoBrava,
    desktopScreenshot: desktopBrava,
    mobileScreenshot: mobileBrava,
    theme: { frame: "#08261d", canvas: "#f0eee6", ink: "#183329", accent: "#c5a863" },
  },
  {
    slug: "cabanas-do-rio",
    name: "Cabanas do Rio",
    featured: true,
    category: "Hospedagem • Experiência",
    description: "Natureza e acolhimento em uma presença digital que convida a conhecer a experiência de hospedagem.",
    url: "https://cabanasdorio.com.br/",
    logo: logoCabanas,
    desktopScreenshot: desktopCabanas,
    mobileScreenshot: mobileCabanas,
    theme: { frame: "#d9dfd3", canvas: "#f0f0e8", ink: "#274437", accent: "#829779" },
  },
  {
    slug: "joacylanny",
    name: "Joacylanny",
    featured: true,
    category: "Psicologia e psicanálise",
    description: "Site profissional para apresentar a atuação de Joacylanny na psicologia e na psicanálise e facilitar o agendamento de atendimento.",
    url: "https://www.joacylannypsi.com.br/",
    desktopScreenshot: desktopJoacylanny,
    mobileScreenshot: mobileJoacylanny,
    showBothOnMobile: true,
    theme: { frame: "#e6ddd3", canvas: "#f3eee7", ink: "#493b34", accent: "#8f725b" },
  },
  {
    slug: "thiemi-zanluca",
    name: "Thiemi Shimizu Zanluca",
    featured: true,
    category: "Terapias integrativas",
    description: "Site profissional para apresentar o trabalho de Thiemi com terapias integrativas, suas experiências de cuidado e as opções de agendamento.",
    url: "https://www.thiemiterapias.com.br/",
    desktopScreenshot: desktopThiemi,
    mobileScreenshot: mobileThiemi,
    showBothOnMobile: true,
    theme: { frame: "#ccd5ca", canvas: "#eef0e5", ink: "#203d31", accent: "#8e7c55" },
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export type PortfolioBrand = { name: string; logo: StaticImageData; url?: string };
export const portfolioBrands: PortfolioBrand[] = [
  ...projects.flatMap(({ name, logo, url }) => logo ? [{ name, logo, url }] : []),
  { name: "Injoy", logo: logoInjoy },
  { name: "Luciana Estruque", logo: logoLuciana },
];

// Keep the original export available to existing consumers.
export const brands = portfolioBrands;

export const testimonials = [
  {
    concept: "Cuidado",
    author: "Ely Oliveira",
    text: "Gostei muito do trabalho. Ficou muito bom! Só tenho a agradecer por todo o carinho e cuidado durante o processo.",
    highlight: "carinho e cuidado durante o processo.",
  },
  {
    concept: "Qualidade",
    author: "Kleber Moreira",
    text: "Gostei bastante do site. Está muito bacana, muito bom. Gostei muito do seu trabalho e de como foi feito. Agora a gente começa uma parceria legal e eu já começo a divulgar também.",
    highlight: "Gostei muito do seu trabalho e de como foi feito.",
  },
  {
    concept: "Parceria",
    author: "Ana Paula",
    text: "Estou amando seu trabalho no meu site. Já amei quando o criou, e agora as ideias e mudanças têm dado cada vez mais vida a ele. Maravilhoso seu trabalho! Vou sempre recomendá-lo para os amigos. E continuamos juntos!",
    highlight: "Vou sempre recomendá-lo para os amigos. E continuamos juntos!",
  },
];
