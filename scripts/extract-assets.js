#!/usr/bin/env node

const fs = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");

const DEFAULT_SITE_URL = "https://www.karolpachecoarquitetura.com.br/";
const siteUrl = process.argv[2] || DEFAULT_SITE_URL;
const rootDir = path.resolve(__dirname, "..");
const outputDir = path.join(rootDir, "public", "assets", "imported");
const auditDir = path.join(rootDir, "audit");
const manifestPath = path.join(auditDir, "assets-manifest.json");

const requestHeaders = {
  "User-Agent":
    "Mozilla/5.0 (compatible; KarolPachecoAssetAudit/1.0; +https://www.karolpachecoarquitetura.com.br/)",
  Accept: "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8"
};

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

async function main() {
  await fs.mkdir(outputDir, { recursive: true });
  await fs.mkdir(auditDir, { recursive: true });

  const response = await fetch(siteUrl, {
    headers: {
      "User-Agent": requestHeaders["User-Agent"],
      Accept: "text/html,application/xhtml+xml"
    }
  });

  if (!response.ok) {
    throw new Error(`Nao foi possivel acessar ${siteUrl}: HTTP ${response.status}`);
  }

  const html = await response.text();
  const assets = extractAssets(html, siteUrl);
  const manifestItems = [];

  for (const [index, asset] of assets.entries()) {
    const downloaded = await downloadAsset(asset, index + 1);

    if (!downloaded) {
      continue;
    }

    manifestItems.push({
      fileName: downloaded.fileName,
      originalUrl: asset.url,
      probableType: classifyAsset(asset, index),
      contentType: downloaded.contentType,
      bytes: downloaded.bytes,
      foundIn: asset.sources
    });
  }

  const manifest = {
    sourceUrl: siteUrl,
    generatedAt: new Date().toISOString(),
    totalFoundInHtml: assets.length,
    totalDownloaded: manifestItems.length,
    assets: manifestItems
  };

  await fs.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");

  console.log(`HTML analisado: ${siteUrl}`);
  console.log(`Imagens encontradas no front-end: ${assets.length}`);
  console.log(`Imagens baixadas: ${manifestItems.length}`);
  console.log(`Destino: ${path.relative(rootDir, outputDir)}`);
  console.log(`Manifest: ${path.relative(rootDir, manifestPath)}`);
}

function extractAssets(html, baseUrl) {
  const byUrl = new Map();

  collectFromTags(html, baseUrl, byUrl, "img", ["src", "data-src", "data-original", "data-image"]);
  collectFromTags(html, baseUrl, byUrl, "source", ["src"]);
  collectFromTags(html, baseUrl, byUrl, "meta", ["content"], (attributes) =>
    /(^|:)(image|logo)$/i.test(attributes.property || attributes.name || "")
  );
  collectFromTags(html, baseUrl, byUrl, "link", ["href"], (attributes) =>
    /icon|apple-touch-icon/i.test(attributes.rel || "")
  );
  collectSrcsets(html, baseUrl, byUrl);
  collectInlineBackgrounds(html, baseUrl, byUrl);

  return Array.from(byUrl.values()).sort((a, b) => a.order - b.order);
}

function collectFromTags(html, baseUrl, byUrl, tagName, attributesToRead, predicate = () => true) {
  const tagRegex = new RegExp(`<${tagName}\\b[^>]*>`, "gi");

  for (const match of html.matchAll(tagRegex)) {
    const tag = match[0];
    const attributes = readAttributes(tag);

    if (!predicate(attributes)) {
      continue;
    }

    for (const attribute of attributesToRead) {
      if (!attributes[attribute]) {
        continue;
      }

      addAsset(byUrl, attributes[attribute], baseUrl, {
        order: match.index,
        source: `${tagName}[${attribute}]`,
        context: contextFor(html, match.index),
        alt: attributes.alt || attributes.title || attributes["aria-label"] || ""
      });
    }
  }
}

function collectSrcsets(html, baseUrl, byUrl) {
  const tagRegex = /<(?:img|source)\b[^>]*>/gi;

  for (const match of html.matchAll(tagRegex)) {
    const tag = match[0];
    const attributes = readAttributes(tag);
    const srcset = attributes.srcset || attributes["data-srcset"];

    if (!srcset) {
      continue;
    }

    for (const candidate of parseSrcset(srcset)) {
      addAsset(byUrl, candidate, baseUrl, {
        order: match.index,
        source: "srcset",
        context: contextFor(html, match.index),
        alt: attributes.alt || attributes.title || attributes["aria-label"] || ""
      });
    }
  }
}

function collectInlineBackgrounds(html, baseUrl, byUrl) {
  const styleAttributeRegex = /\sstyle\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/gi;

  for (const match of html.matchAll(styleAttributeRegex)) {
    const style = decodeHtml(match[2] || match[3] || match[4] || "");

    for (const imageUrl of extractCssUrls(style)) {
      addAsset(byUrl, imageUrl, baseUrl, {
        order: match.index,
        source: "inline-style",
        context: contextFor(html, match.index),
        alt: ""
      });
    }
  }
}

function addAsset(byUrl, rawUrl, baseUrl, metadata) {
  const absoluteUrl = normalizeImageUrl(rawUrl, baseUrl);

  if (!absoluteUrl) {
    return;
  }

  const existing = byUrl.get(absoluteUrl);

  if (existing) {
    if (!existing.sources.includes(metadata.source)) {
      existing.sources.push(metadata.source);
    }

    if (metadata.alt && !existing.alt.includes(metadata.alt)) {
      existing.alt.push(metadata.alt);
    }

    existing.context = `${existing.context} ${metadata.context}`.trim();
    existing.order = Math.min(existing.order, metadata.order);
    return;
  }

  byUrl.set(absoluteUrl, {
    url: absoluteUrl,
    sources: [metadata.source],
    context: metadata.context,
    alt: metadata.alt ? [metadata.alt] : [],
    order: metadata.order
  });
}

function normalizeImageUrl(rawUrl, baseUrl) {
  const decoded = decodeHtml(String(rawUrl || "").trim());

  if (!decoded || decoded.startsWith("data:") || decoded.startsWith("blob:")) {
    return null;
  }

  const withoutWrapping = decoded.replace(/^url\((.*)\)$/i, "$1").replace(/^["']|["']$/g, "");

  try {
    const url = new URL(withoutWrapping, baseUrl);

    if (!["http:", "https:"].includes(url.protocol)) {
      return null;
    }

    if (!isLikelyImageUrl(url)) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

function isLikelyImageUrl(url) {
  const imageExtension = /\.(avif|gif|jpe?g|png|svg|webp)(\?|#|$)/i;
  const pathAndSearch = `${url.pathname}${url.search}`;

  return (
    imageExtension.test(pathAndSearch) ||
    url.hostname.includes("assets.zyrosite.com") ||
    url.pathname.includes("/cdn-cgi/image/")
  );
}

function readAttributes(tag) {
  const attributes = {};
  const attributeRegex = /([^\s"'<>/=]+)\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g;

  for (const match of tag.matchAll(attributeRegex)) {
    attributes[match[1].toLowerCase()] = decodeHtml(match[3] || match[4] || match[5] || "");
  }

  return attributes;
}

function parseSrcset(srcset) {
  const candidates = [];
  let current = "";

  for (const character of srcset) {
    if (character === "," && hasSrcsetDescriptor(current)) {
      candidates.push(current.trim());
      current = "";
      continue;
    }

    current += character;
  }

  if (current.trim()) {
    candidates.push(current.trim());
  }

  return candidates.map((candidate) => candidate.replace(/\s+[\d.]+[wx]$/i, "").trim()).filter(Boolean);
}

function hasSrcsetDescriptor(candidate) {
  return /\s+[\d.]+[wx]$/i.test(candidate.trim());
}

function extractCssUrls(style) {
  const urls = [];
  const urlRegex = /url\(\s*(['"]?)(.*?)\1\s*\)/gi;

  for (const match of style.matchAll(urlRegex)) {
    urls.push(match[2]);
  }

  return urls;
}

function contextFor(html, index) {
  const start = Math.max(0, index - 400);
  const end = Math.min(html.length, index + 400);

  return html
    .slice(start, end)
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 800);
}

function classifyAsset(asset, index) {
  const urlAndLabels = `${asset.url} ${asset.alt.join(" ")} ${asset.sources.join(" ")}`
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
  const haystack = `${urlAndLabels} ${asset.context}`
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

  if (/facebook|instagram|social|linkedin/.test(urlAndLabels)) {
    return "social";
  }

  if (/logo|karol[-_\s]*pacheco|captura-de-tela-2024-06-16-122746/.test(haystack)) {
    return "logo";
  }

  if (/favicon|apple-touch-icon|icon|icone/.test(haystack)) {
    return "icone";
  }

  if (index >= 1 && index <= 5) {
    return "hero";
  }

  if (/hero|banner|cover/.test(haystack)) {
    return "hero";
  }

  if (/unsplash-image|inserir-um-tatulo|21\.41\.59/.test(urlAndLabels)) {
    return "desconhecido";
  }

  if (
    /projeto|suite|quarto|empreendimento|farmacia|loja|apartamento|escritorio|estadio|cafe|catuai|rogban|mendonca|sofia|palmeirense|lurdinha|master|render|captura-de-tela-2024-07|imagem-do-whatsapp/.test(
      haystack
    )
  ) {
    return "projeto";
  }

  return "desconhecido";
}

async function downloadAsset(asset, index) {
  const response = await fetch(asset.url, { headers: requestHeaders });

  if (!response.ok) {
    console.warn(`Ignorando ${asset.url}: HTTP ${response.status}`);
    return null;
  }

  const contentType = response.headers.get("content-type")?.split(";")[0].trim().toLowerCase() || "";

  if (!contentType.startsWith("image/")) {
    console.warn(`Ignorando ${asset.url}: content-type ${contentType || "desconhecido"}`);
    return null;
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  const fileName = buildFileName(asset.url, contentType, index);
  const filePath = path.join(outputDir, fileName);

  await fs.writeFile(filePath, buffer);

  return {
    fileName,
    contentType,
    bytes: buffer.byteLength
  };
}

function buildFileName(originalUrl, contentType, index) {
  const url = new URL(originalUrl);
  const rawBaseName = path.basename(url.pathname) || "asset";
  const parsed = path.parse(rawBaseName);
  const slug = slugify(parsed.name || rawBaseName) || "asset";
  const ext = extensionFor(contentType) || slugify(parsed.ext.replace(".", "")) || "img";
  const unique = crypto.createHash("sha1").update(originalUrl).digest("hex").slice(0, 8);

  return `${String(index).padStart(3, "0")}-${slug}-${unique}.${ext}`;
}

function extensionFor(contentType) {
  const byType = {
    "image/avif": "avif",
    "image/gif": "gif",
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/png": "png",
    "image/svg+xml": "svg",
    "image/webp": "webp",
    "image/x-icon": "ico"
  };

  return byType[contentType] || "";
}

function slugify(value) {
  return String(value)
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function decodeHtml(value) {
  const namedEntities = {
    amp: "&",
    apos: "'",
    gt: ">",
    lt: "<",
    nbsp: " ",
    quot: "\""
  };

  return String(value).replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (entity, body) => {
    if (body[0] === "#") {
      const isHex = body[1]?.toLowerCase() === "x";
      const codePoint = Number.parseInt(body.slice(isHex ? 2 : 1), isHex ? 16 : 10);
      return Number.isFinite(codePoint) ? String.fromCodePoint(codePoint) : entity;
    }

    return namedEntities[body.toLowerCase()] || entity;
  });
}
