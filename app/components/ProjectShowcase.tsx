"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import type { Project } from "../data/home";

type ThemeStyle = CSSProperties & {
  "--project-frame": string;
  "--project-canvas": string;
  "--project-ink": string;
  "--project-accent": string;
};

function themeStyle(project: Project): ThemeStyle {
  return {
    "--project-frame": project.theme.frame,
    "--project-canvas": project.theme.canvas,
    "--project-ink": project.theme.ink,
    "--project-accent": project.theme.accent,
  };
}

function projectAlt(project: Project, viewport: "desktop" | "mobile") {
  return `Página inicial na versão ${viewport} do site de ${project.name}, desenvolvido pela JP Creative`;
}

function ProjectMedia({ project }: { project: Project }) {
  return (
    <div className="project-media">
      <div className="project-desktop-shot">
        <Image src={project.desktopScreenshot} alt={projectAlt(project, "desktop")} sizes="(min-width: 1440px) 540px, (min-width: 1025px) 35vw, 82vw" />
      </div>
      <div className="project-mobile-shot">
        <Image src={project.mobileScreenshot} alt={projectAlt(project, "mobile")} sizes="(min-width: 1025px) 130px, 22vw" />
      </div>
    </div>
  );
}

function ProjectMeta({ project }: { project: Project }) {
  return (
    <div className="project-meta">
      <p>{project.category}</p>
      <h3>{project.name}</h3>
      <span>{project.description}</span>
      <div className="project-actions">
        <Link href={`/projetos/${project.slug}`} aria-label={`Conhecer o projeto de ${project.name}`}>Conhecer projeto</Link>
        <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visitar site de ${project.name} em uma nova aba`}>
          Visitar site <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(() => Math.max(0, projects.findIndex((project) => project.slug === "kleber-moreira")));

  return (
    <>
      <div className="project-showcase" aria-label="Seleção de projetos">
        {projects.map((project, index) => {
          const isActive = index === active;
          const panelId = `project-panel-${project.slug}`;
          return (
            <article className={isActive ? "project-panel is-active" : "project-panel"} style={themeStyle(project)} key={project.slug}>
              <Image className="project-panel-backdrop" src={project.desktopScreenshot} alt="" fill sizes="(min-width: 1025px) 240px, 1px" aria-hidden="true" />
              <button className="project-tab" type="button" aria-expanded={isActive} aria-controls={panelId} aria-label={`Selecionar projeto ${project.name}`} onClick={() => setActive(index)}>
                <span>0{index + 1}</span><strong>{project.name}</strong><span aria-hidden="true">→</span>
              </button>
              <div className="project-panel-content" id={panelId} aria-hidden={!isActive} inert={!isActive}>
                <div className="project-visual">{isActive && <ProjectMedia project={project} />}</div>
                <ProjectMeta project={project} />
              </div>
            </article>
          );
        })}
      </div>

      <div className="project-mobile-list">
        {projects.map((project) => (
          <article className="project-mobile-card" style={themeStyle(project)} key={project.slug}>
            {project.showBothOnMobile ? (
              <div className="project-mobile-pair"><ProjectMedia project={project} /></div>
            ) : (
              <div className="project-mobile-media">
                <Image src={project.mobileScreenshot} alt={projectAlt(project, "mobile")} sizes="(max-width: 767px) 82vw, (max-width: 1024px) 42vw, 1px" />
              </div>
            )}
            <ProjectMeta project={project} />
          </article>
        ))}
      </div>
    </>
  );
}
