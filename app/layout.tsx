import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { StructuredData } from "./components/StructuredData";
import { organizationId, site, websiteId } from "./data/site";
import "./globals.css";

const jakarta = localFont({ src: "./fonts/plus-jakarta-sans-latin.woff2", weight: "200 800", variable: "--font-display", display: "swap" });
const dm = localFont({ src: "./fonts/dm-sans-latin.woff2", weight: "100 1000", variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "JP Creative | Criação e redesign de sites", template: "%s | JP Creative" },
  description: "Design, desenvolvimento e manutenção de sites profissionais para empresas e profissionais autônomos.",
  applicationName: site.name,
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#F6F6F2" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const homeUrl = new URL("/", site.url).href;
  const graph = [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      url: homeUrl,
      logo: `${site.url}/Logo%20JPCreative/Identidade%20Minimalista%20JP%20Creative.png`,
      sameAs: [site.instagram],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: site.name,
      url: homeUrl,
      inLanguage: "pt-BR",
      publisher: { "@id": organizationId },
    },
  ];
  return <html lang="pt-BR" className={`${jakarta.variable} ${dm.variable}`}><body><a className="skip-link" href="#conteudo">Pular para o conteúdo</a><Header /><main id="conteudo" tabIndex={-1}>{children}</main><Footer /><StructuredData data={{ "@graph": graph }} /></body></html>;
}
