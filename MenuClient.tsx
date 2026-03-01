"use client";

import { useMemo, useState } from "react";
import type { Lang, VenueMenu, MenuItem } from "@/lib/types";

function formatLei(x: number, lang: Lang) {
  // Keep it simple: "lei 33.00" like the reference menu
  return lang === "ro" ? `lei ${x.toFixed(2)}` : `RON ${x.toFixed(2)}`;
}

export default function MenuClient({ menu }: { menu: VenueMenu }) {
  const [lang, setLang] = useState<Lang>("ro");
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(menu.categories[0]?.id ?? "");
  const [open, setOpen] = useState<MenuItem | null>(null);

  const itemsByCat = useMemo(() => {
    const normalized = q.trim().toLowerCase();
    return menu.items.filter((it) => {
      const inCat = cat ? it.categoryId === cat : true;
      if (!inCat) return false;
      if (!normalized) return true;
      const name = it.name[lang].toLowerCase();
      const desc = (it.description?.[lang] ?? "").toLowerCase();
      return name.includes(normalized) || desc.includes(normalized);
    });
  }, [menu.items, q, cat, lang]);

  const catCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const c of menu.categories) map.set(c.id, 0);
    for (const it of menu.items) map.set(it.categoryId, (map.get(it.categoryId) ?? 0) + 1);
    return map;
  }, [menu.items, menu.categories]);

  return (
    <div className="container">
      <div className="topbar glass">
        <div className="brand">
          <div>
            <div className="brandTitle">{menu.venueName}</div>
            <div className="brandSub">MENIU DIGITAL</div>
          </div>
        </div>

        <div className="controls">
          <input
            className="input"
            placeholder={lang === "ro" ? "Caută în meniu…" : "Search menu…"}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search"
          />
          <button
            className={"btn" + (lang === "ro" ? " btnPrimary" : "")}
            onClick={() => setLang("ro")}
            aria-pressed={lang === "ro"}
          >
            RO
          </button>
          <button
            className={"btn" + (lang === "en" ? " btnPrimary" : "")}
            onClick={() => setLang("en")}
            aria-pressed={lang === "en"}
          >
            EN
          </button>
          <a className="btn btnPrimary" href={menu.bookingUrl ?? "#"} target="_blank" rel="noreferrer">
            {lang === "ro" ? "Rezervă / Comandă" : "Book / Order"}
          </a>
        </div>
      </div>

      {/* Mobile category chips */}
      <div className="mobileCats" role="navigation" aria-label="Categories">
        {menu.categories.map((c) => (
          <button
            key={c.id}
            className={"chip" + (c.id === cat ? " chipActive" : "")}
            onClick={() => setCat(c.id)}
          >
            {c.icon ? `${c.icon} ` : ""}{c.name[lang]}
          </button>
        ))}
      </div>

      <div style={{ marginTop: 14 }} className="split">
        {/* Desktop left rail */}
        <aside className="rail glass" aria-label="Category list">
          <div className="railTitle">{lang === "ro" ? "Categorii" : "Categories"}</div>
          <div className="catList">
            {menu.categories.map((c) => (
              <button
                key={c.id}
                className={"catBtn" + (c.id === cat ? " catBtnActive" : "")}
                onClick={() => setCat(c.id)}
              >
                <span>{c.icon ? `${c.icon} ` : ""}{c.name[lang]}</span>
                <span className="catCount">{catCounts.get(c.id) ?? 0}</span>
              </button>
            ))}
          </div>
          <div className="footerNote">
            {lang === "ro"
              ? "Tip: Scanează QR-ul de pe masă și ai meniul mereu la zi."
              : "Tip: Scan the table QR and keep the menu always up to date."}
          </div>
        </aside>

        {/* Items */}
        <main>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
            <div>
              <div className="h2">
                {menu.categories.find((x) => x.id === cat)?.name[lang] ?? (lang === "ro" ? "Meniu" : "Menu")}
              </div>
              <div className="muted" style={{ marginTop: 6, fontSize: 13 }}>
                {lang === "ro"
                  ? `Produse: ${itemsByCat.length} • Actualizat: ${menu.updatedAt}`
                  : `Items: ${itemsByCat.length} • Updated: ${menu.updatedAt}`}
              </div>
            </div>

            {menu.phone ? (
              <a className="btn" href={`tel:${menu.phone.replace(/\s+/g, "")}`}>
                {lang === "ro" ? "Sună" : "Call"}
              </a>
            ) : null}
          </div>

          <div style={{ marginTop: 12 }} className="grid">
            {itemsByCat.map((it) => (
              <button
                key={it.id}
                className="card"
                onClick={() => setOpen(it)}
                style={{ padding: 0, cursor: "pointer" }}
                aria-label={`Open ${it.name[lang]}`}
              >
                <div className="thumb">
                  <img src={it.image ?? "/images/p-1.svg"} alt={it.name[lang]} />
                </div>
                <div className="cardBody">
                  <div className="name">{it.name[lang]}</div>
                  <div className="meta">
                    <span>{it.weight ?? ""}</span>
                    <span className="price">{formatLei(it.priceLei, lang)}</span>
                  </div>
                  {it.tags?.length ? (
                    <div className="kvs">
                      {it.tags.map((t) => (
                        <span key={t} className="badge">{t}</span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </button>
            ))}
          </div>

          <div className="footerNote">
            {lang === "ro"
              ? "Demo UI (design unic). Datele pot fi importate din Excel/CSV sau conectate la o bază de date."
              : "Demo UI (unique design). Data can be imported from Excel/CSV or connected to a database."}
          </div>
        </main>
      </div>

      {open ? (
        <div className="backdrop" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modalImg">
              <img src={open.image ?? "/images/p-1.svg"} alt={open.name[lang]} />
            </div>
            <div className="modalBody">
              <div className="modalTop">
                <div>
                  <div className="name" style={{ fontSize: 22 }}>{open.name[lang]}</div>
                  <div className="muted" style={{ marginTop: 6 }}>{open.weight ?? ""}</div>
                </div>
                <button className="close" onClick={() => setOpen(null)} aria-label="Close">✕</button>
              </div>

              <div className="kvs">
                <span className="badge">{formatLei(open.priceLei, lang)}</span>
                <span className="badge">{menu.categories.find((c) => c.id === open.categoryId)?.name[lang]}</span>
                {open.tags?.map((t) => <span key={t} className="badge">{t}</span>)}
              </div>

              {open.description?.[lang] ? (
                <div className="muted" style={{ lineHeight: 1.55 }}>{open.description[lang]}</div>
              ) : (
                <div className="muted" style={{ lineHeight: 1.55 }}>
                  {lang === "ro"
                    ? "Descrierea poate include ingrediente, alergeni, recomandări etc."
                    : "Description can include ingredients, allergens, recommendations, etc."}
                </div>
              )}

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 8 }}>
                <a className="btn btnPrimary" href={menu.bookingUrl ?? "#"} target="_blank" rel="noreferrer">
                  {lang === "ro" ? "Rezervă / Comandă" : "Book / Order"}
                </a>
                {menu.phone ? (
                  <a className="btn" href={`tel:${menu.phone.replace(/\s+/g, "")}`}>
                    {lang === "ro" ? "Sună" : "Call"}
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
