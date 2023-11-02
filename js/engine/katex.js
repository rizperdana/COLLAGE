// Progressive KaTeX renderer. Loads KaTeX CSS + JS from the official CDN on first use.
// Everything remains readable plain text if the CDN is blocked or offline.
const KATEX_VERSION = "0.16.22";
const KATEX_BASE = `https://cdn.jsdelivr.net/npm/katex@${KATEX_VERSION}/dist`;

let loadPromise = null;
let autoTimer = null;

function injectStylesheet() {
  if (document.querySelector('link[data-katex="1"]')) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = `${KATEX_BASE}/katex.min.css`;
  link.dataset.katex = "1";
  link.crossOrigin = "anonymous";
  document.head.appendChild(link);
}

export function loadKatex() {
  if (window.katex) return Promise.resolve(window.katex);
  if (loadPromise) return loadPromise;
  injectStylesheet();
  loadPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `${KATEX_BASE}/katex.min.js`;
    script.async = true;
    script.crossOrigin = "anonymous";
    script.onload = () => (window.katex ? resolve(window.katex) : reject(new Error("KaTeX unavailable")));
    script.onerror = () => reject(new Error("KaTeX CDN blocked"));
    document.head.appendChild(script);
  }).catch((err) => {
    loadPromise = null;
    console.warn("[COLLAGE] KaTeX load skipped:", err.message);
    return null;
  });
  return loadPromise;
}

function renderInline(text) {
  if (!window.katex || typeof window.katex.renderToString !== "function") return null;
  // Split on $$...$$ then $...$ without touching escaped dollars.
  const opts = { throwOnError: false, output: "html" };
  const html = String(text)
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => {
      try { return window.katex.renderToString(expr.trim(), { ...opts, displayMode: true }); }
      catch { return `$$${expr}$$`; }
    })
    .replace(/(^|[^\\$])\$([^$\n]+?)\$/g, (_, lead, expr) => {
      try { return lead + window.katex.renderToString(expr.trim(), { ...opts, displayMode: false }); }
      catch { return lead + `$${expr}$`; }
    });
  return html;
}

export function renderMathIn(container) {
  if (!container) return;
  const nodes = container.querySelectorAll(".formula-math, .math-text");
  for (const node of nodes) {
    if (node.dataset.katexDone === "1") continue;
    const src = node.textContent || "";
    if (!src.includes("$")) continue;
    const html = renderInline(src);
    if (html === null) break;
    node.innerHTML = html;
    node.dataset.katexDone = "1";
  }
}

export function scheduleMathRender(container) {
  if (!container) return;
  const hasMath = [...container.querySelectorAll(".formula-math, .math-text")].some((n) => (n.textContent || "").includes("$"));
  if (!hasMath) return;
  clearTimeout(autoTimer);
  autoTimer = setTimeout(async () => {
    const katex = await loadKatex();
    if (katex) renderMathIn(container);
  }, 30);
}
