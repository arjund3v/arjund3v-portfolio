// Pure helpers, safe to import from both server and client components.

export const isCurrent = (d) => !d.end || /^(present|now|current)$/i.test(d.end.trim());

export const dateText = (d) =>
  d.start ? `${d.start} – ${d.end || "Present"}` : d.end || "Present";

export const techChips = (tech) =>
  String(tech || "")
    .split(/[·,/|]/)
    .map((x) => x.trim())
    .filter(Boolean);

export const safeUrl = (u) => (/^https?:\/\//i.test(u || "") ? u : "");

export const shortUrl = (u) => String(u || "").replace(/^https?:\/\//, "").replace(/\/$/, "");

export const isFeatured = (p) => /^(y|yes|true)$/i.test((p.featured || "").trim());

const ACRONYMS = new Set(["api", "etl", "aws", "ui", "cli", "ai", "sql", "c", "emr", "pdf"]);

// "customer_list_etl" -> "Customer List ETL", "brickable" -> "Brickable". Titles with spaces are left alone.
export const prettyTitle = (t) => {
  const s = String(t || "");
  if (/\s/.test(s)) return s;
  return s
    .split(/[_-]+/)
    .filter(Boolean)
    .map((w) => (ACRONYMS.has(w.toLowerCase()) ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
    .join(" ");
};
