"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { contactServices, emptyContact, prepareWhatsAppContact, type ContactErrors, type ContactValues } from "../lib/contact";

export function ContactForm({ initialService = "" }: { initialService?: string }) {
  const [values, setValues] = useState<ContactValues>({ ...emptyContact, service: initialService });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [draftLink, setDraftLink] = useState("");
  const form = useRef<HTMLFormElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { errors, url } = prepareWhatsAppContact(values);
    setErrors(errors);
    if (!url) {
      const first = Object.keys(errors)[0];
      form.current?.querySelector<HTMLElement>(`#contact-${first}`)?.focus();
      return;
    }
    setDraftLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function update(key: keyof ContactValues, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
    if (draftLink) setDraftLink("");
  }

  const fieldProps = (key: keyof ContactValues) => ({
    id: `contact-${key}`,
    value: values[key],
    required: true,
    "aria-invalid": errors[key] ? true as const : undefined,
    "aria-describedby": errors[key] ? `contact-${key}-error` : undefined,
    onChange: (event: { target: { value: string } }) => update(key, event.target.value),
  });
  const error = (key: keyof ContactValues) => errors[key]
    ? <span className="field-error" id={`contact-${key}-error`}>{errors[key]}</span>
    : null;

  return (
    <form ref={form} className="contact-form" onSubmit={submit} noValidate aria-labelledby="contact-form-title">
      <h2 id="contact-form-title">Conte sobre seu projeto</h2>
      <p className="form-intro">Prepare sua mensagem aqui e confirme o envio no WhatsApp.</p>
      <div className="form-fields">
        <div className="field">
          <label htmlFor="contact-name">Nome</label>
          <input {...fieldProps("name")} autoComplete="name" maxLength={100} />
          {error("name")}
        </div>
        <div className="field">
          <label htmlFor="contact-service">Serviço desejado</label>
          <select {...fieldProps("service")}>
            <option value="">Selecione um serviço</option>
            {contactServices.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </select>
          {error("service")}
        </div>
        <div className="field field-wide">
          <label htmlFor="contact-message">Mensagem</label>
          <textarea {...fieldProps("message")} rows={5} maxLength={3000} placeholder="Conte um pouco sobre o projeto que você tem em mente..." />
          {error("message")}
        </div>
      </div>
      <p className="form-privacy">Evite enviar informações sensíveis. Leia a <Link href="/privacidade">Política de privacidade</Link>.</p>
      <button className="button" type="submit">Enviar pelo WhatsApp <span aria-hidden="true">↗</span></button>
      <div role="status" aria-live="polite" aria-atomic="true">
        {draftLink && <p className="form-status">Se a conversa não abrir, <a href={draftLink} rel="noreferrer">continue no WhatsApp pelo navegador</a> ou use o e-mail ao lado.</p>}
      </div>
    </form>
  );
}
