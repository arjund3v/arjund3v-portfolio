"use client";

import { useState } from "react";

// Logo for a job or school. `logo` can be an image URL or just a website
// (e.g. evertz.com), in which case the site's icon is fetched. Falls back to
// an initials badge when there is no logo or the image fails to load.
const COLORS = ["#2563eb", "#16a34a", "#9333ea", "#dc2626", "#ea580c", "#0891b2", "#4f46e5", "#db2777"];

function srcFor(logo) {
  const v = String(logo || "").trim();
  if (!v) return "";
  if (/^https?:\/\//i.test(v) && /\.(png|jpe?g|svg|webp|gif|ico)(\?|$)/i.test(v)) return v;
  const domain = v.replace(/^https?:\/\//i, "").split("/")[0];
  return domain ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128` : "";
}

export default function Logo({ logo, name }) {
  const [failed, setFailed] = useState(false);
  const src = srcFor(logo);
  const n = String(name || "?");
  const initials = n.split(/\s+/).filter((w) => /^[A-Za-z0-9]/.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "?";
  let h = 0;
  for (const ch of n) h = (h * 31 + ch.charCodeAt(0)) >>> 0;

  if (src && !failed) {
    return (
      <span className="logo-box">
        <img src={src} alt="" width={28} height={28} loading="lazy" onError={() => setFailed(true)} />
      </span>
    );
  }
  return (
    <span className="logo-box mono" style={{ background: COLORS[h % COLORS.length] + "1a", color: COLORS[h % COLORS.length] }} aria-hidden="true">
      {initials}
    </span>
  );
}
