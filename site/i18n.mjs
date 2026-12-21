// German (de) is translated from the English text: DE maps each English string to its German version.
// Anything missing falls back to English and is listed by the build in site/de-missing.json.
import { DE } from "./de.mjs";

export const MISSING = new Set();

export function deOf(en) {
  if (typeof en !== "string") return en;
  const hit = DE[en];
  if (hit === undefined) { MISSING.add(en); return en; }
  return hit;
}

// Deep copy of an English value (string, array or object) with every string translated.
export function deDeep(v) {
  if (typeof v === "string") return deOf(v);
  if (Array.isArray(v)) return v.map(deDeep);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deDeep(x)]));
  return v;
}

// Give every { pt, en } object in a content tree a matching `de`, computed lazily from `en`.
export function addDe(node) {
  if (Array.isArray(node)) { node.forEach(addDe); return node; }
  if (node && typeof node === "object") {
    if ("en" in node && "pt" in node && !("de" in node)) {
      Object.defineProperty(node, "de", { get() { return deDeep(node.en); }, enumerable: false });
    }
    Object.values(node).forEach(addDe);
  }
  return node;
}
