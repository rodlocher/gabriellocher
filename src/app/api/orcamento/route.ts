import { NextResponse } from "next/server";

type LeadPayload = {
  nome?: string;
  whatsapp?: string;
  email?: string;
  tipoEvento?: string;
  dataEvento?: string;
  cidade?: string;
  localEvento?: string;
  convidados?: string;
  formato?: string;
  momentoFesta?: string;
  assessoria?: string;
  mensagem?: string;
  // Honeypot anti-spam
  website?: string;
};

function sanitize(value?: string): string {
  return String(value || "").trim().slice(0, 2000);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LeadPayload;

    // Se o campo invisível honeypot vier preenchido, ignora silenciosamente (bot)
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, mode: "filtered" });
    }

    const lead = {
      nome: sanitize(body.nome),
      whatsapp: sanitize(body.whatsapp),
      email: sanitize(body.email),
      tipoEvento: sanitize(body.tipoEvento),
      dataEvento: sanitize(body.dataEvento),
      cidade: sanitize(body.cidade),
      localEvento: sanitize(body.localEvento),
      convidados: sanitize(body.convidados),
      formato: sanitize(body.formato),
      momentoFesta: sanitize(body.momentoFesta),
      assessoria: sanitize(body.assessoria),
      mensagem: sanitize(body.mensagem),
    };

    if (!lead.nome || !lead.whatsapp || !lead.email || !lead.tipoEvento || !lead.cidade) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Por favor, preencha os campos obrigatórios: nome, WhatsApp, e-mail, tipo de evento e cidade.",
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.SMTP2GO_API_KEY?.trim();
    const fromEmail = process.env.LEAD_FROM_EMAIL?.trim() || "contato@gabriellocher.com.br";
    const toEmail = process.env.LEAD_TO_EMAIL?.trim() || "contato@gabriellocher.com.br";

    // Enquanto o SMTP2GO não for ativado no go-live, retorna sucesso em modo preview
    if (!apiKey) {
      console.info("[Lead Preview — SMTP2GO pendente de ativação]", lead);
      return NextResponse.json({
        ok: true,
        mode: "preview",
        message: "Pedido registrado com sucesso.",
      });
    }

    const textBody = [
      "NOVO PEDIDO DE ORÇAMENTO — SITE GABRIEL LOCHER",
      "------------------------------------------------",
      `Nome: ${lead.nome}`,
      `WhatsApp: ${lead.whatsapp}`,
      `E-mail: ${lead.email}`,
      `Tipo de evento: ${lead.tipoEvento}`,
      `Data prevista: ${lead.dataEvento || "A definir"}`,
      `Cidade / UF: ${lead.cidade}`,
      `Local / Espaço: ${lead.localEvento || "A definir"}`,
      `Nº estimado de convidados: ${lead.convidados || "Não informado"}`,
      `Formato desejado: ${lead.formato || "Quero recomendação"}`,
      `Momento da festa: ${lead.momentoFesta || "Não informado"}`,
      `Assessoria / Produtor: ${lead.assessoria || "Não informado"}`,
      "",
      "Mensagem:",
      lead.mensagem || "(Sem mensagem adicional)",
    ].join("\n");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #16161b; max-width: 620px; line-height: 1.6;">
        <h2 style="margin: 0 0 12px; color: #94712d;">Novo pedido de orçamento — Gabriel Locher</h2>
        <p style="margin: 0 0 16px; color: #5a564f;">Recebido pelo formulário oficial do site.</p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 6px 0; font-weight: bold; width: 200px;">Nome:</td><td>${escapeHtml(lead.nome)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">WhatsApp:</td><td>${escapeHtml(lead.whatsapp)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">E-mail:</td><td>${escapeHtml(lead.email)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Tipo de evento:</td><td>${escapeHtml(lead.tipoEvento)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Data prevista:</td><td>${escapeHtml(lead.dataEvento || "A definir")}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Cidade / UF:</td><td>${escapeHtml(lead.cidade)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Local / Espaço:</td><td>${escapeHtml(lead.localEvento || "A definir")}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Convidados:</td><td>${escapeHtml(lead.convidados || "Não informado")}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Formato desejado:</td><td>${escapeHtml(lead.formato || "Quero recomendação")}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Momento da festa:</td><td>${escapeHtml(lead.momentoFesta || "Não informado")}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Assessoria / Produtor:</td><td>${escapeHtml(lead.assessoria || "Não informado")}</td></tr>
        </table>
        <div style="margin-top: 18px; padding: 14px; background: #faf8f4; border-left: 3px solid #c8a258;">
          <strong>Mensagem:</strong><br/>
          ${escapeHtml(lead.mensagem || "(Sem mensagem adicional)").replace(/\n/g, "<br/>")}
        </div>
      </div>
    `;

    const smtpResponse = await fetch("https://api.smtp2go.com/v3/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: apiKey,
        to: [toEmail],
        sender: `Site Gabriel Locher <${fromEmail}>`,
        subject: `Orçamento: ${lead.tipoEvento} — ${lead.cidade} (${lead.nome})`,
        text_body: textBody,
        html_body: htmlBody,
        custom_headers: [{ header: "Reply-To", value: lead.email }],
      }),
    });

    if (!smtpResponse.ok) {
      console.error("[SMTP2GO Error]", await smtpResponse.text());
      return NextResponse.json(
        {
          ok: false,
          error:
            "Não foi possível enviar o formulário no momento. Tente novamente ou chame direto no WhatsApp.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "smtp2go",
      message: "Pedido enviado com sucesso!",
    });
  } catch (error) {
    console.error("[API /orcamento Error]", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Erro inesperado ao processar seu pedido. Tente novamente.",
      },
      { status: 500 }
    );
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
