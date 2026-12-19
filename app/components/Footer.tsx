"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type FormEvent } from "react";
import { site } from "../data/site";
import "bootstrap-icons/font/bootstrap-icons.css";
import styles from "./Footer.module.css";

const logoBase = "/Logo%20JPCreative/";
const wideLogo = logoBase + "Logo%20minimalista%20JP%20Creative%20em%20branco.webp";
const tallLogo = logoBase + "Logo%20Minimalista%20JP%20Creative.webp";

const greeting = "Olá, João Pedro! Tudo bem?";
const standardMessage = greeting + "\n\nConheci o trabalho da JP Creative pelo site e gostaria de conversar sobre um possível projeto.";

function whatsapp(message: string) {
  return "https://wa.me/" + site.whatsappNumber + "?text=" + encodeURIComponent(message);
}

const directContact = whatsapp(standardMessage);
const groups = [
  { title: "Navegação", links: [
    { href: "/#solucoes", label: "Serviços" },
    { href: "/#projetos", label: "Projetos" },
    { href: "/#processo", label: "Como funciona" },
    { href: "/#monte-seu-projeto", label: "Monte seu projeto" },
  ] },
  { title: "Contato", links: [
    { href: directContact, label: "WhatsApp", external: true },
    { href: "mailto:" + site.email, label: "E-mail", arrow: true },
  ] },
  { title: "Acompanhe", links: [{ href: site.instagram, label: "Instagram", external: true }] },
] as const;

const otherLegal = [
  { href: "/termos", label: "Termos de uso" },
  { href: "/cookies", label: "Cookies" },
  { href: "/reembolsos-e-cancelamentos", label: "Cancelamentos" },
];

function Icon({ name }: { name: string }) {
  return <i className={"bi bi-" + name} aria-hidden="true"/>;
}

function FooterNavigation({ home }: { home: boolean }) {
  return <nav className={styles.navigation} aria-label="Navegação e contatos do rodapé" data-reveal="nav">
    {groups.map(group => <div key={group.title}>
      <h3 className={styles.label}>{group.title}</h3>
      <ul>{group.links.map(link => <li key={link.label}>
        {link.href.startsWith("/#") ? (
          home ? <a href={link.href.slice(1)}>{link.label}</a> : <Link href={link.href} prefetch={false}>{link.label}</Link>
        ) : (
          <a href={link.href} target={"external" in link ? "_blank" : undefined} rel={"external" in link ? "noopener noreferrer" : undefined}>
            {link.label}<Icon name="arrow-up-right"/>
          </a>
        )}
      </li>)}</ul>
    </div>)}
  </nav>;
}

function IdeaLine() {
  function openIdea(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("text");
    const idea = typeof value === "string" ? value.trim() : "";
    const message = idea ? [
      greeting,
      "Estava explorando o site da JP Creative e tive uma ideia.",
      idea,
      "Podemos conversar sobre as possibilidades?",
    ].join("\n\n") : standardMessage;
    window.open(whatsapp(message), "_blank", "noopener,noreferrer");
  }

  return <>
    <form className={styles.idea} onSubmit={openIdea} method="get" action={"https://wa.me/" + site.whatsappNumber} target="_blank" rel="noopener noreferrer">
      <label htmlFor="footer-idea">E se a gente criasse...</label>
      <div className={styles.field}>
        <textarea id="footer-idea" name="text" rows={1} maxLength={300} placeholder="Escreva sua ideia aqui." aria-describedby="footer-idea-privacy"/>
        <button type="submit" aria-label="Abrir minha ideia no WhatsApp"><Icon name="arrow-up-right"/></button>
      </div>
      <p id="footer-idea-privacy" className={styles.privacyNote}>Não inclua informações pessoais ou confidenciais.</p>
    </form>
    <a className={styles.cta} href={directContact} target="_blank" rel="noopener noreferrer">Conversar pelo WhatsApp <Icon name="arrow-up-right"/></a>
  </>;
}

export function Footer() {
  const root = useRef<HTMLElement>(null);
  const home = usePathname() === "/";
  useEffect(() => {
    const footer = root.current;
    if (!footer || typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        (entry.target as HTMLElement).dataset.entered = "";
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08 });
    for (const region of footer.querySelectorAll("[data-reveal]")) observer.observe(region);
    return () => observer.disconnect();
  }, []);

  return (
    <footer id={home ? "contato" : undefined} ref={root} className={styles.footer} aria-labelledby="next-beginning-title">
      <div className={"shell " + styles.inner}>
        <div className={styles.opening} data-reveal="opening">
          <h2 className={styles.headline} id="next-beginning-title"><span>O site termina aqui.</span>{" "}<span>As possibilidades, não.</span></h2>
          <p className={styles.invite}>Tem algo em mente?<br/>Vamos tirar essa ideia do papel.</p>
          <IdeaLine/>
        </div>
        <FooterNavigation home={home}/>
        <div className={styles.signature} data-reveal="signature">
          <picture className={styles.brand}>
            <source media="(max-width: 767px)" srcSet={tallLogo} width={1214} height={1295}/>
            {/* The picture selects one of the pre-optimized official assets. */}
            <img src={wideLogo} alt="JP Creative — Agência Digital" width={2048} height={682} loading="lazy" decoding="async"/>
          </picture>
          <p className={styles.label}>EVOLUA. AGORA.</p>
        </div>
        <div className={styles.legal}>
          <span>© {new Date().getFullYear()} JP Creative</span>
          <nav aria-label="Informações legais" className={styles.legalLinks}>
            <Link href="/privacidade">Política de Privacidade</Link>
            {otherLegal.map(link => <Link href={link.href} key={link.href}>{link.label}</Link>)}
          </nav>
          <a className={styles.return} href={home ? "#inicio" : "#conteudo"}>Voltar ao início <Icon name="arrow-up"/></a>
        </div>
      </div>
    </footer>
  );
}
