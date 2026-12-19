"use client";

import { useEffect, useId, useRef, useState } from "react";
import { projects, empty, steps, questions, hints, reconcile, buildWhatsAppMessage, type Configuration, type ProjectType, type Option } from "../data/possibility-builder";
import { site } from "../data/site";
import { BuilderIcon, DigitalBlueprint } from "./DigitalBlueprint";
import "bootstrap-icons/font/bootstrap-icons.css";
import styles from "./PossibilityBuilder.module.css";

const toggle = (list: string[], value: string) => list.includes(value) ? list.filter(item => item !== value) : [...list, value];
const fallbackGoal = "preciso-de-ajuda-para-definir";

function Choice({ item, name, checked, onChange, radio = false, description, grid = false }: {
  item: Option; name: string; checked: boolean; onChange: () => void; radio?: boolean; description?: string; grid?: boolean;
}) {
  return <label className={grid ? styles.feature : styles.option}>
    <input type={radio ? "radio" : "checkbox"} name={name} value={item.id} checked={checked} onChange={onChange}/>
    <BuilderIcon name={item.icon}/>
    <span><strong>{item.label}</strong>{description && <small>{description}</small>}</span>
    <span className={styles.mark} aria-hidden="true">{checked ? <BuilderIcon name="check2"/> : grid ? "+" : radio ? "" : null}</span>
  </label>;
}

export function PossibilityBuilder() {
  const id = useId();
  const [config,setConfig] = useState<Configuration>(empty);
  const [index,setIndex] = useState(0);
  const [unlocked,setUnlocked] = useState(0);
  const [editing,setEditing] = useState(false);
  const [backward,setBackward] = useState(false);
  const [feedback,setFeedback] = useState("");
  const [copyFallback,setCopyFallback] = useState(false);
  const [materialize,setMaterialize] = useState(false);
  const [mobilePreview,setMobilePreview] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const [confirmation,setConfirmation] = useState<ProjectType | "reset" | null>(null);
  const reset = useRef<HTMLButtonElement>(null);
  const optionGroup = useRef<HTMLFieldSetElement>(null);
  const motion = useRef(false);

  const project = config.type ? projects[config.type] : null;
  const goals = project?.goals.filter(item => config.goals.includes(item.id)) ?? [];
  const features = project?.features.filter(item => config.features.includes(item.id)) ?? [];
  const goalLabels = goals.map(item => item.id === "outro-objetivo" && config.custom.trim() ? "Outro objetivo: " + config.custom.trim() : item.label);
  const featureLabels = features.map(item => item.label);
  const solution = config.type === "undecided" ? "Ainda não defini. Gostaria de receber orientação." : project?.label ?? "";
  const needsHelp = config.guidance || config.type === "undecided" || config.goals.includes(fallbackGoal);
  const summary = index === 4;
  const valid = Boolean(index === 0 ? project : index === 1 ? goals.length : true);
  const message = buildWhatsAppMessage(solution, goalLabels, featureLabels, needsHelp, config.notes.trim());
  const phone = /^\+[1-9]\d{7,14}$/.test("+" + site.whatsappNumber) ? site.whatsappNumber : "";
  const link = phone && project && goals.length ? "https://wa.me/" + phone + "?text=" + encodeURIComponent(message) : "";

  useEffect(() => {
    if (!motion.current) return;
    heading.current?.focus({ preventScroll: true });
    const bounds = heading.current?.getBoundingClientRect();
    if (bounds && (bounds.top < 0 || bounds.bottom > window.innerHeight)) heading.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [index]);

  useEffect(() => {
    if (!confirmation || modal.current?.open) return;
    modal.current?.showModal();
    cancel.current?.focus();
  }, [confirmation]);

  function go(next: number, edit = false, showEnding = false) {
    motion.current = true;
    setFeedback("");
    setCopyFallback(false);
    setBackward(next < index);
    setEditing(edit);
    setMaterialize(showEnding);
    setMobilePreview(false);
    setIndex(next);
  }

  function commitType(type: ProjectType) {
    const changed = config.type !== null && config.type !== type;
    setConfig(reconcile(config,type));
    if (changed) {
      if (!projects[type].goals.some(item => config.goals.includes(item.id))) setUnlocked(0);
      setFeedback("Confira os objetivos e as funcionalidades disponíveis para a nova solução.");
    }
  }

  function selectType(type: ProjectType) {
    if (type === config.type) return;
    const updated = reconcile(config,type);
    if (updated.goals.length < config.goals.length || updated.features.length < config.features.length) {
      setConfirmation(type);
    } else commitType(type);
  }

  function proceed() {
    if (!valid) return;
    if (editing && index !== 0 && project && goals.length) {
      if (index === 1 && unlocked < 3) { setUnlocked(2); go(2); }
      else go(4);
      return;
    }
    if (editing && index === 0 && goals.length && !feedback) { go(4); return; }
    const next = index + 1;
    setUnlocked(Math.max(unlocked, Math.min(next,3)));
    go(next,false,index === 3 && !editing);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setFeedback("Resumo copiado.");
      setCopyFallback(false);
    } catch {
      setFeedback("Não consegui copiar automaticamente. O texto está pronto para copiar manualmente.");
      setCopyFallback(true);
      requestAnimationFrame(() => {
        const field = document.getElementById(id + "-copy") as HTMLTextAreaElement | null;
        field?.focus();
        field?.select();
      });
    }
  }

  const groups = [
    { title: "Solução", contents: [solution] },
    { title: "Objetivos", contents: goalLabels },
    { title: "Funcionalidades", contents: featureLabels.length ? featureLabels : ["Funcionalidades a definir durante nossa conversa."] },
    { title: "Observações", contents: config.notes.trim() ? [config.notes.trim()] : [] },
  ];

  return <section id="monte-seu-projeto" className={styles.builder} aria-labelledby={id + "-title"}>
    <div className={"shell " + styles.shell}>
      <header className={styles.intro}>
        <h2 id={id + "-title"}>E se construíssemos <em>algo juntos?</em></h2>
        <p>Escolha o que você imagina. Nós ajudamos a transformar em realidade.</p>
      </header>
      <div className={styles.workbench} data-summary={summary || undefined}>
        <ol className={styles.progress} aria-label={summary ? "Quatro etapas concluídas" : "Etapa " + (index + 1) + " de 4"}>
          {steps.map((step,i) => <li key={step} data-state={i === index ? "current" : i < index || i < unlocked ? "done" : "future"}>
            <button type="button" disabled={i === index || i > unlocked || (i > 1 && !goals.length)} aria-current={i === index ? "step" : undefined} aria-label={"Etapa " + (i + 1) + " de 4: " + step} onClick={() => go(i,summary || editing)}>
              <span aria-hidden="true">0{i + 1}</span><span className={styles.segment} />
            </button>
          </li>)}
        </ol>
        <div className={styles.preview}>
          <button type="button" className={styles.previewToggle} aria-expanded={mobilePreview} aria-controls={id + "-blue"} onClick={() => setMobilePreview(v => !v)}>{mobilePreview ? "Recolher esboço" : "Expandir esboço"} <BuilderIcon name={mobilePreview ? "dash" : "plus"}/></button>
          <div id={id + "-blue"} data-expanded={mobilePreview || undefined}>
            <DigitalBlueprint config={config} goals={goals} features={features} finished={summary}/>
            {materialize && summary && <div className={styles.materialize} aria-hidden="true"><span>ERA APENAS UMA IDEIA.</span><span>AGORA TEM UM CAMINHO.</span></div>}
          </div>
        </div>
        <div className={styles.interview} data-direction={backward ? "back" : "next"} key={index}>
          {summary ? <>
            <p className={styles.eyebrow}>SEU PROJETO</p>
            <h3 tabIndex={-1} ref={heading}>Sua ideia ganhou forma.</h3>
            <p className={styles.help}>Agora temos um ponto de partida. Vamos conversar sobre como transformar essa ideia em realidade?</p>
            <dl className={styles.summary}>
              {groups.map(({title,contents},i) => <div className={styles.summaryRow} key={title}>
                <dt>{title}</dt><dd>{contents.length > 1 ? <ul>{contents.map(v => <li key={v}>{v}</li>)}</ul> : contents[0] || <span className={styles.visuallyHidden}>Opcional</span>}</dd>
                <button type="button" className={styles.textButton} onClick={() => go(i,true)} aria-label={contents.length ? "Editar " + title : "Adicionar observações"}>{contents.length ? "Editar" : "Adicionar observações"} <BuilderIcon name="pencil"/></button>
              </div>)}
              {needsHelp && <div className={styles.summaryRow}><dt>Orientação</dt><dd>Gostaria de receber orientação.</dd></div>}
            </dl>
            <p className={styles.help}>O escopo, os valores e os prazos serão definidos após nossa conversa.</p>
            {link ? <><p className={styles.sendHelp}>Envie sua ideia pelo WhatsApp e vamos conversar.</p><a href={link} target="_blank" rel="noopener noreferrer" className={styles.cta}>Vamos construir juntos? <BuilderIcon name="arrow-up-right"/></a></> : <p className={styles.help}>O WhatsApp está indisponível no momento. Você pode copiar o resumo.</p>}
            <div className={styles.actions}><button type="button" className={styles.textButton} onClick={copy}><BuilderIcon name="copy"/> Copiar resumo</button><button type="button" className={styles.textButton} ref={reset} onClick={() => setConfirmation("reset")}>Reiniciar projeto</button></div>
            {copyFallback && <label className={styles.field}>Resumo para cópia<textarea id={id + "-copy"} rows={5} readOnly value={message} /></label>}
          </> : <>
            <p className={styles.eyebrow}>0{index + 1} / {steps[index]}</p>
            <h3 tabIndex={-1} ref={heading} id={id + "-question"}>{questions[index]}</h3>
            <p id={id + "-hint"} className={styles.help}>{hints[index]}</p>
            {index < 3 && <fieldset ref={optionGroup} className={index === 2 ? styles.features : styles.options} aria-describedby={id + "-hint"}>
              <legend className={styles.visuallyHidden}>{questions[index]}</legend>
              {index === 0 && (Object.keys(projects) as ProjectType[]).map(type => <Choice key={type} item={{...projects[type],id:type}} name={id + "-type"} radio description={projects[type].description} checked={config.type === type} onChange={() => selectType(type)}/>)}
              {index === 1 && project?.goals.map(item => <Choice key={item.id} item={item} name={id + "-goals"} checked={config.goals.includes(item.id)} onChange={() => setConfig(c => ({...c,goals:toggle(c.goals,item.id),custom:item.id === "outro-objetivo" && c.goals.includes(item.id) ? "" : c.custom}))}/>)}
              {index === 2 && <>{project?.features.map(item => <Choice key={item.id} item={item} name={id + "-features"} grid checked={config.features.includes(item.id)} onChange={() => setConfig(c => ({...c,features:toggle(c.features,item.id)}))}/>)}<Choice item={{id:"orientacao",label:"Prefiro receber orientação.",icon:"chat-dots"}} name={id + "-guidance"} grid checked={config.guidance} onChange={() => setConfig(c => ({...c,guidance:!c.guidance}))}/></>}
            </fieldset>}
            {index === 1 && config.goals.includes("outro-objetivo") && <label className={styles.field}>Qual é o outro objetivo? (opcional)<input maxLength={120} value={config.custom} onChange={e => setConfig(c => ({...c,custom:e.target.value}))}/></label>}
            {index === 3 && <label className={styles.field}>Observações (opcional)
              <textarea placeholder="Gostaria de criar uma solução para..." rows={4} maxLength={500} value={config.notes} onChange={e => setConfig(c => ({...c,notes:e.target.value}))} aria-describedby={id + "-privacy"}/>
              <span className={styles.fieldMeta}><span id={id + "-privacy"}>Não inclua informações pessoais ou confidenciais.</span><span>{config.notes.length}/500</span></span></label>}
            {!valid && <p className={styles.guidance}>{index === 0 ? "Escolha uma opção para continuar." : "Escolha pelo menos um objetivo para continuar."}</p>}
            <div className={styles.nav}>
              {(index > 0 || editing) && <button className={styles.textButton} type="button" onClick={() => editing && project && goals.length ? go(4) : go(Math.max(0,index-1))}><BuilderIcon name="arrow-left"/> Voltar</button>}
              <button className={styles.cta} type="button" disabled={!valid} onClick={proceed}>{index === 3 ? "Visualizar meu projeto" : editing && index > 0 ? "Salvar e voltar ao resumo" : "Continuar"} <BuilderIcon name="arrow-right"/></button>
            </div>
          </>}
          <p className={styles.feedback} role="status">{feedback}</p>
        </div>
      </div>
      <noscript><p>Para usar o configurador, ative o JavaScript ou <a href={site.whatsapp}>fale diretamente com a JP Creative pelo WhatsApp</a>.</p></noscript>
    </div>
    <dialog ref={modal} className={styles.dialog} aria-labelledby={id + "-confirm"} onClose={() => { (confirmation === "reset" ? reset.current : optionGroup.current?.querySelector<HTMLElement>("input:checked"))?.focus(); setConfirmation(null); }}>
      <form method="dialog">
        <h3 id={id + "-confirm"}>{summary ? "Deseja começar uma nova ideia?" : "Alterar o tipo do projeto?"}</h3>
        <p>{summary ? "As escolhas atuais serão removidas." : "As escolhas que não se aplicam à nova solução serão removidas. O restante será preservado."}</p>
        <div className={styles.actions}><button ref={cancel} className={styles.textButton} value="cancel">{summary ? "Manter meu projeto" : "Manter solução atual"}</button>
          <button className={styles.cta} value="confirm" onClick={() => {
            if (confirmation && confirmation !== "reset") commitType(confirmation);
            else { setConfig(empty); setUnlocked(0); go(0); }
          }}>{summary ? "Começar novamente" : "Alterar solução"}</button></div>
      </form>
    </dialog>
  </section>;
}
