/**
 * Google Apps Script — Planilha bd_gabriel (aba "Depoimentos")
 *
 * COMO INSTALAR:
 * 1. Abra a planilha "bd_gabriel" no Google Sheets.
 * 2. Vá em: Extensões > Apps Script.
 * 3. Apague o código padrão e cole este arquivo inteiro.
 * 4. Salve (Ctrl+S) com o nome "API Depoimentos Gabriel Locher".
 * 5. Clique em: Implantar > Nova implantação.
 * 6. Em "Selecionar tipo", escolha "App da Web".
 * 7. Em "Executar como", deixe "Eu (seu e-mail)".
 * 8. Em "Quem pode acessar", selecione "Qualquer pessoa".
 * 9. Clique em "Implantar", autorize o acesso e copie a URL do App da Web.
 * 10. Adicione essa URL na variável GOOGLE_SHEETS_TESTIMONIALS_URL
 *     (no arquivo .env.local localmente e em Settings > Environment Variables na Vercel).
 */

function doGet() {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Depoimentos");

    if (!sheet) {
      return jsonResponse({
        ok: false,
        error: 'Aba "Depoimentos" não encontrada.',
        items: [],
      });
    }

    var values = sheet.getDataRange().getValues();
    if (values.length < 2) {
      return jsonResponse({ ok: true, items: [] });
    }

    // Mapeia os cabeçalhos dinamicamente (independente da ordem das colunas)
    var headers = values[0].map(function (h) {
      return String(h || "")
        .trim()
        .toLowerCase();
    });

    var items = [];

    for (var i = 1; i < values.length; i++) {
      var row = values[i];
      var record = {};

      for (var j = 0; j < headers.length; j++) {
        if (headers[j]) {
          record[headers[j]] = row[j];
        }
      }

      var publicado = normalizeBool(record["publicado"]);
      var depoimento = String(record["depoimento"] || "").trim();

      if (!publicado || !depoimento) {
        continue;
      }

      var estrelasRaw = Number(record["estrelas"]);
      var estrelas = !isNaN(estrelasRaw) && estrelasRaw >= 1 && estrelasRaw <= 5
        ? Math.round(estrelasRaw)
        : 5;

      items.push({
        id: "sheet-" + (i + 1),
        data: formatDate(record["data"]),
        foto_url: String(record["foto_url"] || "").trim(),
        depoimento: depoimento,
        contexto: String(record["contexto"] || "").trim(),
        autor: String(record["autor"] || "Cliente").trim(),
        estrelas: estrelas,
        origem: String(record["origem"] || "WhatsApp").trim(),
        categoria: String(record["categoria"] || "Evento").trim(),
        destaque_home: normalizeBool(record["destaque_home"]),
        publicado: true,
      });
    }

    // Ordena pelos mais recentes primeiro (quando houver data válida)
    items.sort(function (a, b) {
      return String(b.data || "").localeCompare(String(a.data || ""));
    });

    return jsonResponse({
      ok: true,
      updatedAt: new Date().toISOString(),
      count: items.length,
      items: items,
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: String(err),
      items: [],
    });
  }
}

function normalizeBool(value) {
  if (value === true) return true;
  var str = String(value || "")
    .trim()
    .toUpperCase();
  return str === "SIM" || str === "TRUE" || str === "1" || str === "S" || str === "YES";
}

function formatDate(value) {
  if (!value) return "";
  if (Object.prototype.toString.call(value) === "[object Date]" && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, Session.getScriptTimeZone(), "yyyy-MM-dd");
  }
  var str = String(value).trim();
  // Converte dd/mm/yyyy para yyyy-mm-dd para facilitar ordenação
  var brMatch = str.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (brMatch) {
    return brMatch[3] + "-" + brMatch[2] + "-" + brMatch[1];
  }
  return str;
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
