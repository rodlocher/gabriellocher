/**
 * Google Apps Script — Planilha bd_gabriel (abas "Depoimentos" e "Videos")
 *
 * COMO ATUALIZAR A IMPLANTAÇÃO EXISTENTE (MANTENDO A MESMA URL!):
 * 1. Abra Extensões > Apps Script na planilha "bd_gabriel".
 * 2. Substitua TODO o código por este arquivo e salve (Ctrl+S).
 * 3. Clique em: Implantar > Gerenciar implantações.
 * 4. Clique no ícone de lápis (Editar) na implantação ativa.
 * 5. Em "Versão", escolha "Nova versão".
 * 6. Clique em "Implantar".
 *    (Pronto! A URL do App da Web continua exatamente a mesma — não precisa mudar nada na Vercel!)
 */

function doGet() {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var items = readTestimonials(ss);
    var videos = readVideos(ss);

    return jsonResponse({
      ok: true,
      updatedAt: new Date().toISOString(),
      count: items.length,
      items: items,
      videos: videos,
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: String(err),
      items: [],
      videos: {},
    });
  }
}

function readTestimonials(ss) {
  var sheet = ss.getSheetByName("Depoimentos");
  if (!sheet) return [];

  var values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];

  var headers = values[0].map(function (h) {
    return normalizeHeader(h);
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
    var estrelas =
      !isNaN(estrelasRaw) && estrelasRaw >= 1 && estrelasRaw <= 5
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

  items.sort(function (a, b) {
    return String(b.data || "").localeCompare(String(a.data || ""));
  });

  return items;
}

function readVideos(ss) {
  var sheet = ss.getSheetByName("Videos") || ss.getSheetByName("Vídeos");
  if (!sheet) return {};

  var values = sheet.getDataRange().getValues();
  if (values.length < 2) return {};

  var headers = values[0].map(function (h) {
    return normalizeHeader(h);
  });

  var videos = {};

  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    var chave = "";
    var local = "";
    var urlVideo = "";
    var playlistSpotify = "";
    var playlistYoutube = "";

    for (var j = 0; j < headers.length; j++) {
      var key = headers[j];
      var val = String(row[j] || "").trim();
      if (!key) continue;

      if (key === "chave") chave = val.toLowerCase();
      else if (key === "local") local = val;
      else if (key.indexOf("url_video") === 0) urlVideo = val;
      else if (key.indexOf("playlist_spotify") === 0) playlistSpotify = val;
      else if (key.indexOf("playlist_youtube") === 0) playlistYoutube = val;
    }

    if (!chave) continue;

    videos[chave] = {
      chave: chave,
      local: local,
      url_video: urlVideo,
      playlist_spotify: playlistSpotify,
      playlist_youtube: playlistYoutube,
    };
  }

  return videos;
}

function normalizeHeader(h) {
  return String(h || "")
    .trim()
    .toLowerCase();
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
  if (
    Object.prototype.toString.call(value) === "[object Date]" &&
    !isNaN(value.getTime())
  ) {
    return Utilities.formatDate(value, Session.getScriptTimeZone(), "yyyy-MM-dd");
  }
  var str = String(value).trim();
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
