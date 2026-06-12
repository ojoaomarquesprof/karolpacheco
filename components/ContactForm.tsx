"use client";

import { type FormEvent, type ReactNode, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type FormState = {
  nome: string;
  email: string;
  telefone: string;
  tipoProjeto: string;
  mensagem: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

type ContactFormProps = {
  className?: string;
};

const initialState: FormState = {
  nome: "",
  email: "",
  telefone: "",
  tipoProjeto: "",
  mensagem: ""
};

const projectTypes = [
  "Projeto arquitetônico",
  "Projeto de interiores",
  "Fachadas comerciais",
  "Regularização de imóveis",
  "Consultoria de obra",
  "Compatibilização e suporte técnico"
];

export default function ContactForm({ className }: ContactFormProps) {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});

  function updateField(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateForm(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const message = [
      "Olá, Karol! Vim pelo site e gostaria de conversar sobre um projeto.",
      "",
      `Nome: ${form.nome}`,
      `Email: ${form.email}`,
      `Telefone: ${form.telefone}`,
      `Tipo de projeto: ${form.tipoProjeto}`,
      `Mensagem: ${form.mensagem}`
    ].join("\n");

    // Futuramente, este ponto pode enviar o lead para Resend, Supabase ou outro serviço antes de abrir o WhatsApp.
    window.open(`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn("rounded-[6px] border border-brand-dark/10 bg-white p-6 shadow-soft sm:p-8", className)}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nome" error={errors.nome} errorId="nome-error">
          <input
            id="nome"
            name="nome"
            autoComplete="name"
            required
            value={form.nome}
            onChange={(event) => updateField("nome", event.target.value)}
            aria-invalid={errors.nome ? "true" : undefined}
            aria-describedby={errors.nome ? "nome-error" : undefined}
            className={inputClassName}
          />
        </Field>

        <Field label="E-mail" error={errors.email} errorId="email-error">
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClassName}
          />
        </Field>

        <Field label="Telefone" error={errors.telefone} errorId="telefone-error">
          <input
            id="telefone"
            name="telefone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={form.telefone}
            onChange={(event) => updateField("telefone", event.target.value)}
            aria-invalid={errors.telefone ? "true" : undefined}
            aria-describedby={errors.telefone ? "telefone-error" : undefined}
            className={inputClassName}
          />
        </Field>

        <Field label="Tipo de projeto" error={errors.tipoProjeto} errorId="tipoProjeto-error">
          <select
            id="tipoProjeto"
            name="tipoProjeto"
            required
            value={form.tipoProjeto}
            onChange={(event) => updateField("tipoProjeto", event.target.value)}
            aria-invalid={errors.tipoProjeto ? "true" : undefined}
            aria-describedby={errors.tipoProjeto ? "tipoProjeto-error" : undefined}
            className={cn(inputClassName, "select-custom-arrow h-12 py-0 cursor-pointer")}
          >
            <option value="">Selecione uma opção</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </Field>

        <Field label="Mensagem" error={errors.mensagem} errorId="mensagem-error" className="sm:col-span-2">
          <textarea
            id="mensagem"
            name="mensagem"
            rows={7}
            required
            value={form.mensagem}
            onChange={(event) => updateField("mensagem", event.target.value)}
            aria-invalid={errors.mensagem ? "true" : undefined}
            aria-describedby={errors.mensagem ? "mensagem-error" : undefined}
            className={cn(inputClassName, "min-h-36 py-3 leading-7")}
          />
        </Field>
      </div>

      <button
        type="submit"
        className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[6px] bg-brand-wine px-5 text-sm font-semibold text-brand-cream transition-colors hover:bg-brand-dark sm:w-auto"
      >
        Enviar pelo WhatsApp
        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  errorId,
  className,
  children
}: {
  label: string;
  error?: string;
  errorId?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={cn("grid gap-2 text-sm font-semibold text-brand-dark", className)}>
      {label}
      {children}
      {error && (
        <span id={errorId} role="alert" className="text-xs font-medium text-brand-wine">
          {error}
        </span>
      )}
    </label>
  );
}

function validateForm(form: FormState) {
  const errors: FormErrors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!form.nome.trim()) {
    errors.nome = "Informe seu nome.";
  }

  if (!emailPattern.test(form.email.trim())) {
    errors.email = "Informe um e-mail válido.";
  }

  if (!form.telefone.trim()) {
    errors.telefone = "Informe seu telefone.";
  }

  if (!form.tipoProjeto) {
    errors.tipoProjeto = "Selecione o tipo de projeto.";
  }

  if (!form.mensagem.trim()) {
    errors.mensagem = "Escreva uma breve mensagem.";
  }

  return errors;
}

const inputClassName =
  "min-h-12 rounded-[6px] border border-brand-dark/12 bg-brand-cream px-4 text-base font-normal text-brand-dark transition-colors placeholder:text-brand-muted/70 focus:border-brand-gold";
