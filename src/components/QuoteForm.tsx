"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";

const EVENT_OPTIONS = [
  { value: "Casamento", queryKey: "casamento" },
  { value: "Evento Corporativo / Confraternização", queryKey: "corporativo" },
  { value: "Aniversário Adulto / Bodas", queryKey: "aniversario-bodas" },
  { value: "Outro evento privado ou institucional", queryKey: "outro" },
];

const FORMAT_OPTIONS = [
  { value: "Quero recomendação do formato ideal", queryKey: "" },
  { value: "Solo (voz, guitarra/violão e pedaleiras)", queryKey: "solo" },
  { value: "Duo Acústico (voz + percussão/bateria)", queryKey: "duo-acustico" },
  { value: "Four Jazz — Quarteto (voz, piano, baixo e bateria)", queryKey: "four-jazz" },
  {
    value: "De Volta aos Grandes Bailes — Banda (7 músicos + trio de metais)",
    queryKey: "de-volta-aos-grandes-bailes",
  },
];

const MOMENT_OPTIONS = [
  "Receptivo + Jantar + Abertura de pista",
  "Receptivo / Coquetel",
  "Jantar / Confraternização",
  "Abertura de pista / Show principal",
  "Ainda estamos definindo o roteiro",
];

type FormState = {
  nome: string;
  whatsapp: string;
  email: string;
  tipoEvento: string;
  dataEvento: string;
  cidade: string;
  localEvento: string;
  convidados: string;
  formato: string;
  momentoFesta: string;
  assessoria: string;
  mensagem: string;
  website: string; // honeypot
};

export function QuoteForm() {
  const searchParams = useSearchParams();
  const eventoParam = (searchParams.get("evento") || "").toLowerCase();
  const formatoParam = (searchParams.get("formato") || "").toLowerCase();
  const assuntoParam = (searchParams.get("assunto") || "").toLowerCase();

  const initialEvent =
    EVENT_OPTIONS.find((opt) => opt.queryKey === eventoParam)?.value || "";
  const initialFormat =
    FORMAT_OPTIONS.find((opt) => opt.queryKey === formatoParam)?.value ||
    FORMAT_OPTIONS[0].value;
  const initialMessage =
    assuntoParam === "press-kit"
      ? "Gostaria de receber o Press Kit oficial e materiais de produção do Gabriel Locher."
      : "";

  const [form, setForm] = useState<FormState>({
    nome: "",
    whatsapp: "",
    email: "",
    tipoEvento: initialEvent,
    dataEvento: "",
    cidade: "",
    localEvento: "",
    convidados: "",
    formato: initialFormat,
    momentoFesta: MOMENT_OPTIONS[0],
    assessoria: "",
    mensagem: initialMessage,
    website: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function buildLeadWhatsAppLink() {
    const lines = [
      "Olá! Acabei de enviar um pedido de orçamento pelo site do Gabriel Locher:",
      `• Nome: ${form.nome}`,
      `• Tipo de evento: ${form.tipoEvento}`,
      form.dataEvento ? `• Data: ${form.dataEvento}` : "",
      `• Cidade: ${form.cidade}`,
      form.localEvento ? `• Local: ${form.localEvento}` : "",
      form.convidados ? `• Convidados (estimativa): ${form.convidados}` : "",
      `• Formato: ${form.formato}`,
      form.momentoFesta ? `• Momento da festa: ${form.momentoFesta}` : "",
      form.assessoria ? `• Assessoria / Produtor: ${form.assessoria}` : "",
      form.mensagem ? `• Mensagem: ${form.mensagem}` : "",
    ].filter(Boolean);

    return buildWhatsAppUrl(lines.join("\n"));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/orcamento", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setError(
          data.error ||
            "Não foi possível enviar o formulário. Verifique os campos e tente novamente."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setError(
        "Erro de conexão ao enviar seu pedido. Tente novamente ou fale direto pelo WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-[3px] border border-gold-dark/40 bg-white p-8 sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-[2px] bg-stage text-gold-light">
          <CheckCircle2 className="h-6 w-6" />
        </div>

        <h2 className="mt-5 font-serif text-3xl font-medium text-ink sm:text-4xl">
          Pedido recebido com sucesso!
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          Obrigado, <strong>{form.nome}</strong>. Recebemos os detalhes do seu evento em{" "}
          <strong>{form.cidade}</strong> e nossa equipe retornará com a recomendação e
          proposta sob medida.
        </p>

        <div className="mt-6 rounded-[3px] border border-ink/10 bg-linen/70 p-5 text-xs leading-relaxed text-ink-muted">
          <p className="font-semibold text-ink">Quer agilizar o atendimento agora?</p>
          <p className="mt-1">
            Você também pode enviar este mesmo resumo direto para o WhatsApp da produção
            com um clique:
          </p>
          <a
            href={buildLeadWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-dourado mt-4 inline-flex items-center gap-2 rounded-[2px] px-5 py-3 text-xs tracking-wider uppercase"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Enviar resumo no WhatsApp</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-xs font-semibold tracking-wider text-ink-muted uppercase underline-offset-4 hover:text-gold-dark hover:underline"
        >
          Enviar outro pedido de orçamento
        </button>
      </div>
    );
  }

  const inputClass =
    "mt-1.5 w-full rounded-[2px] border border-ink/20 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:border-gold-dark focus:outline-none";
  const labelClass = "block text-xs font-semibold tracking-wider text-ink uppercase";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[3px] border border-ink/10 bg-white p-6 shadow-xs sm:p-9"
    >
      {/* Campo invisível anti-spam (honeypot) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Não preencher</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => handleChange("website", e.target.value)}
        />
      </div>

      <h2 className="font-serif text-3xl font-medium text-ink">
        Conte sobre o seu evento
      </h2>
      <p className="mt-2 text-sm text-ink-muted">
        Quanto mais detalhes você compartilhar, mais assertiva será a nossa proposta.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        {/* Nome */}
        <div className="sm:col-span-2">
          <label htmlFor="nome" className={labelClass}>
            Nome completo *
          </label>
          <input
            id="nome"
            type="text"
            required
            placeholder="Seu nome"
            value={form.nome}
            onChange={(e) => handleChange("nome", e.target.value)}
            className={inputClass}
          />
        </div>

        {/* WhatsApp */}
        <div>
          <label htmlFor="whatsapp" className={labelClass}>
            WhatsApp (com DDD) *
          </label>
          <input
            id="whatsapp"
            type="tel"
            required
            placeholder="(11) 99999-9999"
            value={form.whatsapp}
            onChange={(e) => handleChange("whatsapp", e.target.value)}
            className={inputClass}
          />
        </div>

        {/* E-mail */}
        <div>
          <label htmlFor="email" className={labelClass}>
            E-mail *
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="voce@email.com"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Tipo de evento */}
        <div>
          <label htmlFor="tipoEvento" className={labelClass}>
            Tipo de evento *
          </label>
          <select
            id="tipoEvento"
            required
            value={form.tipoEvento}
            onChange={(e) => handleChange("tipoEvento", e.target.value)}
            className={inputClass}
          >
            <option value="">Selecione o tipo de evento</option>
            {EVENT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.value}
              </option>
            ))}
          </select>
        </div>

        {/* Data */}
        <div>
          <label htmlFor="dataEvento" className={labelClass}>
            Data prevista
          </label>
          <input
            id="dataEvento"
            type="date"
            value={form.dataEvento}
            onChange={(e) => handleChange("dataEvento", e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Cidade */}
        <div>
          <label htmlFor="cidade" className={labelClass}>
            Cidade / Estado *
          </label>
          <input
            id="cidade"
            type="text"
            required
            placeholder="Ex.: São Paulo / SP"
            value={form.cidade}
            onChange={(e) => handleChange("cidade", e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Local */}
        <div>
          <label htmlFor="localEvento" className={labelClass}>
            Local ou espaço do evento
          </label>
          <input
            id="localEvento"
            type="text"
            placeholder="Buffet, fazenda, hotel, clube ou a definir"
            value={form.localEvento}
            onChange={(e) => handleChange("localEvento", e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Convidados */}
        <div>
          <label htmlFor="convidados" className={labelClass}>
            Número estimado de convidados
          </label>
          <input
            id="convidados"
            type="text"
            placeholder="Ex.: 180 convidados"
            value={form.convidados}
            onChange={(e) => handleChange("convidados", e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Momento da festa */}
        <div>
          <label htmlFor="momentoFesta" className={labelClass}>
            Momento da festa
          </label>
          <select
            id="momentoFesta"
            value={form.momentoFesta}
            onChange={(e) => handleChange("momentoFesta", e.target.value)}
            className={inputClass}
          >
            {MOMENT_OPTIONS.map((moment) => (
              <option key={moment} value={moment}>
                {moment}
              </option>
            ))}
          </select>
        </div>

        {/* Formato desejado */}
        <div className="sm:col-span-2">
          <label htmlFor="formato" className={labelClass}>
            Formato desejado ou recomendação
          </label>
          <select
            id="formato"
            value={form.formato}
            onChange={(e) => handleChange("formato", e.target.value)}
            className={inputClass}
          >
            {FORMAT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.value}
              </option>
            ))}
          </select>
        </div>

        {/* Assessoria / Produtor */}
        <div className="sm:col-span-2">
          <label htmlFor="assessoria" className={labelClass}>
            Assessoria ou produtor do evento (opcional)
          </label>
          <input
            id="assessoria"
            type="text"
            placeholder="Nome da assessoria / agência (ou deixe em branco)"
            value={form.assessoria}
            onChange={(e) => handleChange("assessoria", e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Mensagem */}
        <div className="sm:col-span-2">
          <label htmlFor="mensagem" className={labelClass}>
            Mensagem e detalhes adicionais
          </label>
          <textarea
            id="mensagem"
            rows={4}
            placeholder="Conte um pouco sobre o estilo da festa, horário previsto ou alguma preferência importante."
            value={form.mensagem}
            onChange={(e) => handleChange("mensagem", e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {error && (
        <p className="mt-5 rounded-[2px] border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
          {error}
        </p>
      )}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] leading-relaxed text-ink-muted">
          Ao enviar, você concorda com nossa{" "}
          <Link href="/privacidade" className="underline hover:text-gold-dark">
            Política de Privacidade
          </Link>
          .
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="btn-dourado inline-flex items-center justify-center gap-2 rounded-[2px] px-7 py-3.5 text-sm tracking-wide disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Enviando pedido...</span>
            </>
          ) : (
            <>
              <span>Solicitar proposta sob medida</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
