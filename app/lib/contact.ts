import { services, site } from "../data/site";

export type ContactValues = { name: string; service: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactValues, string>>;
export const emptyContact: ContactValues = { name: "", service: "", message: "" };

export const contactServices = [
  ...services.map(({ title }, index) => ({ value: String(index + 1), label: index === 0 ? "Criação de site profissional" : title })),
  { value: "reformulacao", label: "Reformulação de site" },
  { value: "seo", label: "SEO e melhorias de desempenho" },
  { value: "parceria", label: "Modelo de parceria" },
  { value: "outro", label: "Outro serviço" },
];

export function prepareWhatsAppContact(input: ContactValues) {
  const name = input.name.trim();
  const message = input.message.trim();
  const service = contactServices.find(({ value }) => value === input.service);
  const errors: ContactErrors = {};

  if (!name || name.length > 100) errors.name = "Informe seu nome.";
  if (!service) errors.service = "Selecione o serviço desejado.";
  if (!message || message.length > 3000) errors.message = "Escreva uma mensagem de até 3.000 caracteres.";
  if (!service || Object.keys(errors).length) return { errors, url: null };

  const text = [
    "Olá! Encontrei a JP Creative pelo site e gostaria de conversar sobre um projeto.",
    `Meu nome é ${name}.`,
    `Tenho interesse em ${service.label}.`,
    `Sobre o projeto:\n${message}`,
    "Podemos conversar?",
  ].join("\n\n");
  const url = new URL(site.whatsapp);
  url.searchParams.set("text", text);
  return { errors, url: url.href };
}
