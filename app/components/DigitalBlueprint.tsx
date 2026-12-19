import { projects, type Configuration, type Option } from "../data/possibility-builder";
import styles from "./PossibilityBuilder.module.css";

export function BuilderIcon({ name }: { name: string }) {
  return <i className={"bi bi-" + name} aria-hidden="true" />;
}

export function DigitalBlueprint({ config, goals, features, finished }: {
  config: Configuration; goals: Option[]; features: Option[]; finished: boolean;
}) {
  const type = config.type;
  const modules = features.slice(0, 4);
  const structure = [
    { paths: "M83 66h194v124H83z M83 87h194", inners: "M97 110h166v30H97z M97 150h76v26H97z M184 150h79v26h-79z" },
    { paths: "M83 66h194v124H83z M83 86h194 M124 86v104", inners: "M138 100h55v34h-55z M205 100h57v34h-57z M138 145h124v31H138z" },
    { paths: "M147 54h66a9 9 0 0 1 9 9v130a9 9 0 0 1-9 9h-66a9 9 0 0 1-9-9V63a9 9 0 0 1 9-9z M172 64h16 M169 190h22", inners: "M149 77h62v44h-62z M149 129h28v45h-28z M183 129h28v45h-28z" },
  ][type === "website" ? 0 : type === "system" ? 1 : 2];
  const status = finished ? "CONCEITO ORGANIZADO" : config.features.length ? "EM CONSTRUÇÃO" : type ? "ESTRUTURA DEFINIDA" : "IDEIA";
  return <aside className={styles.blueprint} aria-label="Esboço conceitual do projeto">
    <div className={styles.blueHeader}><span>PROJECT BLUEPRINT</span><span>CONCEPT / 001</span></div>
    <div className={styles.drawing} aria-hidden="true">
      <svg viewBox="0 0 360 250" fill="none">
        <path className={styles.axis} d="M180 15v220M20 125h320 M25 36h18m-9-9v18m283-9h18m-9-9v18M25 212h18m-9-9v18m283-9h18m-9-9v18" />
        {type && type !== "undecided" ? <g key={type}>
          <path pathLength="1" className={styles.frame} d={structure.paths} />
          <path className={styles.wire} d={structure.inners} />
          {goals.slice(0, 3).map((goal,i) => <g key={goal.id} className={styles.goalShape}>
            <path d={"M" + (100 + i * 79) + " 216h56"} />
            <circle cx={100 + i * 79} cy="216" r="3" />
          </g>)}
        </g> : <g key={type ?? "initial"}>
          <path pathLength="1" className={styles.frame} d={type ? "M180 56l68 38v64l-68 38-68-38V94z M112 94l68 40 68-40 M180 134v62 M146 75l68 38" : "M180 78l47 47-47 47-47-47z M180 106l19 19-19 19-19-19z"} />
          <circle cx="180" cy="125" r="2.5" className={styles.goalShape} />
        </g>}
      </svg>
      <span className={styles.drawingLabel}>{type ? projects[type].label : "Uma possibilidade"}</span>
    </div>
    {(goals.length > 0 || features.length > 0) && <div aria-hidden="true" className={styles.modules}>
      {(features.length ? modules : goals.slice(0, 3)).map(item => <span className={styles.module} key={item.id}><BuilderIcon name={item.icon} /><span>{item.label}</span></span>)}
      {features.length > modules.length && <span className={styles.module}>+{features.length - modules.length} módulos</span>}
    </div>}
    <div className={styles.blueFooter}><span>STATUS / {status}</span><span>Esboço conceitual</span></div>
  </aside>;
}
