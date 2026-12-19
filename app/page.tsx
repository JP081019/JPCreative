import type { Viewport } from "next";
import { TypographicHero } from "./components/TypographicHero";
import { TrustStrip } from "./components/TrustStrip";
import { PossibilityLab } from "./components/PossibilityLab";
import { MineralCarousel } from "./components/MineralCarousel";
import { mineralProjects } from "./data/mineral-projects";
import { approvedTestimonials } from "./data/testimonials";
import { CreationLine } from "./components/CreationLine";
import { PossibilityBuilder } from "./components/PossibilityBuilder";
import { Testimonials } from "./components/Testimonials";
import { portfolioBrands } from "./data/home";
import { pageMetadata } from "./lib/metadata";

export const metadata = pageMetadata(
  "Criação e redesign de sites profissionais",
  "A JP Creative cria, moderniza e mantém sites profissionais para empresas e profissionais autônomos. Conheça os projetos e solicite um orçamento.",
  "/",
);

export const viewport: Viewport = { themeColor: "#16191B" };

const trustBrands = ["Cabanas do Rio", "Luciana Estruque", "Kleber Moreira", "Ana Paula"].flatMap(name =>
  portfolioBrands.filter(brand => brand.name === name).map(({ name, logo }) => ({ name, logo }))
);
const anaPaulaQuote = { author: "Ana Paula", quote: "Maravilhoso seu trabalho! Vou sempre recomendá-lo" };
// The provided copy is previewable locally, but production requires recorded permission.
const trustQuote = approvedTestimonials.find(item => item.author === anaPaulaQuote.author && item.quote === anaPaulaQuote.quote)
  ?? (process.env.NODE_ENV === "development" ? anaPaulaQuote : undefined);

export default function Home() {

  return (
    <>
      <TypographicHero />
      <TrustStrip brands={trustBrands} quote={trustQuote} />
      <PossibilityLab />

      <MineralCarousel projects={mineralProjects} />

      <CreationLine />
      <PossibilityBuilder />
      <Testimonials />
    </>
  );
}
