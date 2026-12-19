import type { StaticImageData } from "next/image";
import load from "../../public/Telas/desktop-load.webp";
import cantinho from "../../public/Telas/desktop-cantinho.webp";
import luciana from "../../public/Telas/desktop-luciana.webp";
import { projects } from "./home";

export type MineralProject = {
  id: string;
  name: string;
  image: StaticImageData;
  imageAlt: string;
  url: string;
  approvedForDisplay: boolean;
};

const additions = {
  "load-tecnologia": { name: "LOAD Tecnologia", image: load, url: "https://www.load.tec.br/" },
  "cantinho-da-natureza": { name: "Cantinho da Natureza", image: cantinho, url: "https://www.cantinhodanatureza.com.br/" },
  "luciana-estruque": { name: "Luciana Estruque", image: luciana, url: "https://www.lucianaestruque.com.br/" },
} as const;

const order = [
  "load-tecnologia", "cabanas-do-rio", "cantinho-da-natureza", "luciana-estruque",
  "thiemi-zanluca", "joacylanny", "kleber-moreira", "ana-dias",
] as const;

export const mineralProjects: MineralProject[] = order.flatMap((id) => {
  const added = id in additions ? additions[id as keyof typeof additions] : null;
  const existing = projects.find((project) => project.slug === id && project.featured && !project.preview);
  const project = added ?? (existing && { name: existing.name, image: existing.desktopScreenshot, url: existing.url });
  return project ? [{ id, ...project, imageAlt: `Captura do site de ${project.name}`, approvedForDisplay: true }] : [];
}).filter((project) => project.approvedForDisplay);
