// HTML renderer for CekResiKu. All pages are pre-rendered to static HTML at build time.
import {
  SITE,
  COURIERS,
  COURIER_BY_CODE,
  HOME_FAQ,
  BLOG_POSTS,
} from "./data.mjs";

let assetVersion = "";
export function setAssetVersion(version) {
  assetVersion = version ? String(version) : "";
}
function assetUrl(pathname) {
  return assetVersion ? `${pathname}?v=${assetVersion}` : pathname;
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const ICON_PATHS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  check: '<path d="m5 12.5 4.2 4.2L19 6.8"/>',
  shield: '<path d="M12 3 5 6v5c0 4.4 2.9 8.3 7 9.5 4.1-1.2 7-5.1 7-9.5V6l-7-3Z"/><path d="m9 12 2.2 2.2L15 10.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.3 7.6 7.7 4.3 7.7-4.3"/><path d="M12 12v9"/>',
  truck: '<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
  pin: '<path d="M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
  close: '<path d="m6 6 12 12"/><path d="M18 6 6 18"/>',
  bolt: '<path d="M13 2 5 14h6l-1 8 8-12h-6l1-8Z"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.6-4L4 9"/><path d="M4 4v5h5"/><path d="M4 13a8 8 0 0 0 14.6 4L20 15"/><path d="M20 20v-5h-5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
  external: '<path d="M14 4h6v6"/><path d="M10 14 20 4"/><path d="M20 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4"/>',
  trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="m6 7 1 13h10l1-13"/>',
  chat: '<path d="M21 12a8 8 0 0 1-8 8H4l2-4a8 8 0 1 1 15-4Z"/><path d="M8 11h8"/><path d="M8 15h5"/>',
};

export function icon(name, className = "icon") {
  const body = ICON_PATHS[name] ?? "";
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

export function logoMarkup(className = "brand") {
  return `<span class="${className}">
    <svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="12" fill="#2346e0"/>
      <path d="M20 9.5 29 14.5v10L20 29.5l-9-5v-10L20 9.5Z" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="m11.3 14.7 8.7 4.8 8.7-4.8M20 19.5v9.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="30.5" cy="29" r="7" fill="#059669" stroke="#fff" stroke-width="2"/>
      <path d="m27.4 29.1 2 2.1 4-4.3" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <span class="brand-text"><span class="brand-name">${SITE.name}</span><span class="brand-sub">Cek resi &amp; lacak paket</span></span>
  </span>`;
}

const NAV = [
  { href: "/", label: "Beranda", key: "home" },
  { href: "/kurir/", label: "Kurir", key: "couriers" },
  { href: "/blog/", label: "Blog", key: "blog" },
  { href: "/faq/", label: "FAQ", key: "faq" },
  { href: "/tentang-kami/", label: "Tentang", key: "about" },
  { href: "/kontak/", label: "Kontak", key: "contact" },
];

function navMarkup(active) {
  return `<nav class="site-nav" id="site-nav" aria-label="Navigasi utama">
    <ul class="nav-list">
      ${NAV.map(
        (n) =>
          `<li><a href="${n.href}" class="nav-link${active === n.key ? " is-active" : ""}"${active === n.key ? ' aria-current="page"' : ""}>${n.label}</a></li>`,
      ).join("")}
    </ul>
  </nav>`;
}

function breadcrumbMarkup(items) {
  return `<nav class="breadcrumbs" aria-label="Jejak navigasi">
    <ol>
      ${items
        .map((item, i) =>
          i === items.length - 1
            ? `<li><span aria-current="page">${escapeHtml(item.name)}</span></li>`
            : `<li><a href="${item.path}">${escapeHtml(item.name)}</a>${icon("arrow", "icon breadcrumb-sep")}</li>`,
        )
        .join("")}
    </ol>
  </nav>`;
}

function breadcrumbSchema(items, siteUrl) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

function faqSchema(faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

function baseSchema(siteUrl) {
  return [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: SITE.name,
      url: `${siteUrl}/`,
      description: SITE.description,
      logo: { "@type": "ImageObject", url: `${siteUrl}/assets/img/favicon.svg` },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: SITE.name,
      url: `${siteUrl}/`,
      inLanguage: "id-ID",
      description: SITE.description,
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ];
}

export function layout({
  title,
  description,
  path = "/",
  siteUrl,
  active = "",
  noindex = false,
  ogType = "website",
  imageAlt = "Ilustrasi van pengiriman dan paket untuk layanan cek resi CekResiKu",
  jsonLd = [],
  bodyClass = "",
  body,
}) {
  const canonical = `${siteUrl}${path}`;
  const image = `${siteUrl}/assets/img/hero-logistics.jpg`;
  const fullTitle = title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;
  const graph = [...baseSchema(siteUrl), ...jsonLd].filter(Boolean);
  const ldJson = graph
    .map(
      (item) =>
        `<script type="application/ld+json">${JSON.stringify(
          item["@type"] ? { "@context": "https://schema.org", ...item } : item,
        ).replaceAll("<", "\\u003c")}</script>`,
    )
    .join("\n    ");

  return `<!doctype html>
<html lang="${SITE.lang}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(fullTitle)}</title>
    <meta name="description" content="${escapeHtml(description)}">
    <meta name="robots" content="${noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large"}">
    <link rel="canonical" href="${escapeHtml(canonical)}">
    <meta name="theme-color" content="#2346e0">
    <meta name="color-scheme" content="light">
    <meta property="og:locale" content="${SITE.locale}">
    <meta property="og:type" content="${ogType}">
    <meta property="og:site_name" content="${SITE.name}">
    <meta property="og:title" content="${escapeHtml(fullTitle)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:url" content="${escapeHtml(canonical)}">
    <meta property="og:image" content="${escapeHtml(image)}">
    <meta property="og:image:width" content="1280">
    <meta property="og:image:height" content="691">
    <meta property="og:image:alt" content="${escapeHtml(imageAlt)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(fullTitle)}">
    <meta name="twitter:description" content="${escapeHtml(description)}">
    <meta name="twitter:image" content="${escapeHtml(image)}">
    <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
    <link rel="preload" href="/assets/fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="${assetUrl("/assets/styles.css")}">
    <script src="${assetUrl("/assets/app.js")}" defer></script>
    ${ldJson}
  </head>
  <body class="${bodyClass}">
    <a class="skip-link" href="#main">Lewati ke konten utama</a>
    <div class="top-note">
      <div class="container top-note-inner">
        <span>${icon("info", "icon icon-sm")} Pelacakan langsung masih tahap uji dan belum terverifikasi dengan resi nyata.</span>
        <a href="/faq/#status-uji">Pelajari status pengujian</a>
      </div>
    </div>
    <header class="site-header" data-site-header>
      <div class="container header-inner">
        <a class="brand-link" href="/" aria-label="${SITE.name} — beranda">${logoMarkup()}</a>
        ${navMarkup(active)}
        <div class="header-actions">
          <a class="btn btn-primary btn-sm header-cta" href="/#lacak">${icon("search", "icon icon-sm")} Lacak Paket</a>
          <button class="nav-toggle" type="button" aria-label="Buka menu" aria-expanded="false" aria-controls="site-nav" data-nav-toggle>
            <span class="nav-toggle-open">${icon("menu", "icon")}</span>
            <span class="nav-toggle-close">${icon("close", "icon")}</span>
          </button>
        </div>
      </div>
    </header>
    <main id="main">
${body}
    </main>
    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <a class="brand-link" href="/" aria-label="${SITE.name} — beranda">${logoMarkup()}</a>
          <p>${SITE.description}</p>
          <p class="footer-small">Situs pelacak paket independen. Tidak berafiliasi dengan kurir mana pun.</p>
        </div>
        <div class="footer-col">
          <h3>Kurir utama</h3>
          <ul>
            <li><a href="/kurir/lion-parcel/">Cek Resi Lion Parcel</a></li>
            <li><a href="/kurir/jt-cargo/">Cek Resi J&amp;T Cargo</a></li>
            <li><a href="/kurir/">Semua kurir</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>Jelajahi</h3>
          <ul>
            <li><a href="/blog/">Blog &amp; panduan</a></li>
            <li><a href="/faq/">FAQ</a></li>
            <li><a href="/tentang-kami/">Tentang Kami</a></li>
            <li><a href="/kontak/">Kontak</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>Legal</h3>
          <ul>
            <li><a href="/kebijakan-privasi/">Kebijakan Privasi</a></li>
            <li><a href="/syarat-ketentuan/">Syarat &amp; Ketentuan</a></li>
          </ul>
        </div>
      </div>
      <div class="container footer-bottom">
        <p>© 2026 ${SITE.name}. Dibuat untuk membantu pelacakan paket di Indonesia.</p>
        <p>Data pelacakan berasal dari penyedia pihak ketiga. Selalu cek tautan resmi kurir untuk keputusan penting.</p>
      </div>
    </footer>
    <div class="toast" role="status" aria-live="polite" data-toast hidden></div>
  </body>
</html>
`;
}

function optionsForCourier(selected = "", autoLabel = "Deteksi otomatis") {
  const featured = COURIERS.filter((c) => c.code === "lion" || c.code === "jnt_cargo");
  const rest = COURIERS.filter((c) => c.code !== "lion" && c.code !== "jnt_cargo");
  const opt = (c) =>
    `<option value="${c.code}"${selected === c.code ? " selected" : ""}>${escapeHtml(c.name)}</option>`;
  return `
      <option value=""${selected === "" ? " selected" : ""}>${escapeHtml(autoLabel)}</option>
      <optgroup label="Kurir utama">${featured.map(opt).join("")}</optgroup>
      <optgroup label="Kurir lainnya">${rest.map(opt).join("")}</optgroup>`;
}

export function trackingForm({ selected = "", idPrefix = "track", compact = false } = {}) {
  const inputId = `${idPrefix}-resi`;
  const selectId = `${idPrefix}-courier`;
  const errorId = `${idPrefix}-error`;
  const hintId = `${idPrefix}-hint`;
  const selectedCourier = COURIER_BY_CODE[selected];
  return `<form class="track-form${compact ? " track-form-compact" : ""}" data-track-form data-official-url="${escapeHtml(
    selectedCourier?.officialUrl ?? "",
  )}" data-official-label="${escapeHtml(selectedCourier?.officialLabel ?? "")}" data-courier-name="${escapeHtml(
    selectedCourier?.name ?? "",
  )}" novalidate>
      <div class="field field-resi">
        <label for="${inputId}">Nomor resi</label>
        <div class="input-wrap">
          <span class="input-icon">${icon("box", "icon")}</span>
          <input id="${inputId}" name="resi" type="text" inputmode="text" autocomplete="off" autocapitalize="characters"
            spellcheck="false" placeholder="Ketik nomor resi" maxlength="40" required
            aria-describedby="${hintId} ${errorId}">
        </div>
        <p class="field-hint" id="${hintId}">6–40 huruf, angka, atau tanda hubung. Tanpa spasi.</p>
      </div>
      <div class="field field-courier">
        <label for="${selectId}">Kurir</label>
        <div class="select-wrap">
          <span class="input-icon">${icon("truck", "icon")}</span>
          <select id="${selectId}" name="courier">${optionsForCourier(selected)}
          </select>
        </div>
      </div>
      <button class="btn btn-primary btn-track" type="submit">
        <span class="btn-track-label">${icon("search", "icon")} Lacak Paket</span>
        <span class="btn-track-loading" hidden><span class="spinner" aria-hidden="true"></span> Mencari paket…</span>
      </button>
      <p class="form-error" id="${errorId}" role="alert" hidden></p>
    </form>`;
}

export function recentSearches() {
  return `<div class="recent" data-recent hidden>
      <div class="recent-head">
        <p class="recent-title">${icon("clock", "icon icon-sm")} Pencarian terakhir</p>
        <button class="link-btn" type="button" data-clear-recent>${icon("trash", "icon icon-sm")} Hapus riwayat</button>
      </div>
      <ul class="recent-list" data-recent-list></ul>
      <p class="recent-note">Riwayat hanya disimpan di browser ini.</p>
    </div>`;
}

export function resultSection() {
  return `<section class="result-section" id="hasil" aria-labelledby="hasil-title" hidden data-result-section>
      <div class="container">
        <div class="result-shell">
          <div class="result-heading">
            <div>
              <p class="eyebrow">Hasil pelacakan</p>
              <h2 id="hasil-title">Status paket Anda</h2>
            </div>
            <button class="btn btn-ghost btn-sm" type="button" data-reset-result>${icon("close", "icon icon-sm")} Tutup hasil</button>
          </div>
          <div class="result-loading" data-result-skeleton hidden aria-hidden="true">
            <div class="skeleton skeleton-line skeleton-short"></div>
            <div class="skeleton-card">
              <div class="skeleton skeleton-circle"></div>
              <div class="skeleton-stack">
                <div class="skeleton skeleton-line skeleton-md"></div>
                <div class="skeleton skeleton-line skeleton-long"></div>
                <div class="skeleton skeleton-line skeleton-sm"></div>
              </div>
            </div>
            <div class="skeleton-timeline">
              <div class="skeleton skeleton-line skeleton-long"></div>
              <div class="skeleton skeleton-line skeleton-md"></div>
              <div class="skeleton skeleton-line skeleton-long"></div>
            </div>
            <p class="loading-text">Menghubungi penyedia pelacakan…</p>
          </div>
          <div class="result-output" data-result-output aria-live="polite"></div>
        </div>
      </div>
    </section>`;
}

function courierCard(c, featured = false) {
  return `<article class="courier-card${featured ? " courier-card-featured" : ""}">
      <div class="courier-card-top">
        <span class="courier-mark courier-accent-${c.accent}" aria-hidden="true">${escapeHtml(c.short)}</span>
        <span class="tag">${escapeHtml(c.category)}</span>
      </div>
      <h3><a href="/kurir/${c.slug}/" class="stretched-link">Cek Resi ${escapeHtml(c.name)}</a></h3>
      <p>${escapeHtml(c.tagline)}</p>
      <span class="card-link" aria-hidden="true">Lacak paket ${icon("arrow", "icon icon-sm")}</span>
    </article>`;
}

export function homePage(siteUrl) {
  const featured = COURIERS.filter((c) => c.code === "lion" || c.code === "jnt_cargo");
  const others = COURIERS.filter((c) => c.code !== "lion" && c.code !== "jnt_cargo");
  const faqPreview = HOME_FAQ.slice(0, 6);
  const posts = BLOG_POSTS.slice(0, 3);
  const title = "Cek Resi Lion Parcel & J&T Cargo Online | CekResiKu";
  const description =
    "Cek resi Lion Parcel, J&T Cargo, dan 9 kurir lain secara gratis. Lihat status paket, riwayat pengiriman, dan tautan pelacakan resmi dalam satu halaman.";

  const body = `
    <section class="hero" id="lacak">
      <div class="hero-bg" aria-hidden="true"></div>
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="pill">${icon("truck", "icon icon-sm")} Pelacak paket independen untuk Indonesia</p>
          <h1>Cek Resi Lion Parcel &amp; J&amp;T Cargo, Lacak Paket Lebih Tenang</h1>
          <p class="hero-lead">Satu tempat untuk mengecek status kiriman dari Lion Parcel, J&amp;T Cargo, dan 9 kurir lainnya. Gratis, tanpa daftar, dan data ditampilkan apa adanya.</p>
          <div class="tracker-card">
            ${trackingForm({ selected: "", idPrefix: "home" })}
            ${recentSearches()}
            <div class="tracker-meta">
              <span>${icon("lock", "icon icon-sm")} Tanpa akun</span>
              <span>${icon("bolt", "icon icon-sm")} Gratis</span>
              <span>${icon("shield", "icon icon-sm")} Data dari penyedia</span>
            </div>
          </div>
          <ul class="trust-list" aria-label="Keunggulan singkat">
            <li>${icon("check", "icon icon-sm")} Lion Parcel &amp; J&amp;T Cargo jadi prioritas</li>
            <li>${icon("check", "icon icon-sm")} 11 kurir dalam satu formulir</li>
            <li>${icon("check", "icon icon-sm")} Tautan resmi selalu tersedia</li>
          </ul>
        </div>
        <div class="hero-art">
          <div class="hero-art-frame">
            <img src="/assets/img/hero-logistics.jpg" width="1280" height="691" alt="Ilustrasi van pengiriman berwarna biru dengan paket kardus, pin lokasi, dan tanda centang hijau" fetchpriority="high" decoding="async">
            <div class="float-card float-card-a">
              <span class="float-icon float-icon-green">${icon("check", "icon")}</span>
              <span><strong>Data apa adanya</strong><small>Tanpa hasil buatan</small></span>
            </div>
            <div class="float-card float-card-b">
              <span class="float-icon">${icon("truck", "icon")}</span>
              <span><strong>11 kurir</strong><small>Mulai dari 2 kurir utama</small></span>
            </div>
          </div>
        </div>
      </div>
    </section>
    ${resultSection()}

    <section class="section section-soft" aria-labelledby="kurir-utama-title">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">Kurir unggulan</p>
          <h2 id="kurir-utama-title">Cek resi kurir utama lebih cepat</h2>
          <p>Lion Parcel dan J&amp;T Cargo tersedia sebagai pilihan utama. Halaman khusus tiap kurir memuat panduan format resi, langkah pelacakan, dan tautan resmi.</p>
        </div>
        <div class="grid grid-2 featured-grid">
          ${featured.map((c) => courierCard(c, true)).join("")}
        </div>
        <div class="other-couriers">
          <h3>Kurir lain yang tersedia</h3>
          <div class="chip-grid">
            ${others.map((c) => `<a class="courier-chip" href="/kurir/${c.slug}/"><span class="courier-dot courier-accent-${c.accent}" aria-hidden="true"></span>${escapeHtml(c.name)}</a>`).join("")}
          </div>
          <a class="btn btn-outline" href="/kurir/">Lihat semua kurir ${icon("arrow", "icon icon-sm")}</a>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="cara-kerja-title">
      <div class="container">
        <div class="section-head section-head-center">
          <p class="eyebrow">Cara kerja</p>
          <h2 id="cara-kerja-title">Tiga langkah mengecek resi</h2>
          <p>Tidak perlu aplikasi tambahan. Siapkan nomor resi dari label paket atau halaman pesanan Anda.</p>
        </div>
        <ol class="steps-grid">
          <li class="step-card">
            <span class="step-num" aria-hidden="true">1</span>
            <span class="step-icon">${icon("copy", "icon")}</span>
            <h3>Salin nomor resi</h3>
            <p>Ambil nomor resi dari bukti kirim, label paket, atau halaman pesanan. Pastikan semua huruf dan angka sudah benar.</p>
          </li>
          <li class="step-card">
            <span class="step-num" aria-hidden="true">2</span>
            <span class="step-icon">${icon("search", "icon")}</span>
            <h3>Pilih kurir dan lacak</h3>
            <p>Pilih Lion Parcel, J&amp;T Cargo, atau kurir lain. Biarkan deteksi otomatis bila Anda tidak yakin dengan kurirnya.</p>
          </li>
          <li class="step-card">
            <span class="step-num" aria-hidden="true">3</span>
            <span class="step-icon">${icon("clock", "icon")}</span>
            <h3>Baca timeline paket</h3>
            <p>Lihat status terbaru, riwayat perjalanan, dan waktu pembaruan. Jika data belum tersedia, gunakan tautan resmi kurir.</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="section section-tint" aria-labelledby="fitur-title">
      <div class="container">
        <div class="split-layout">
          <div class="section-head">
            <p class="eyebrow">Kenapa CekResiKu</p>
            <h2 id="fitur-title">Fitur yang membantu, bukan yang berlebihan</h2>
            <p>Kami fokus pada kejelasan informasi dan kejujuran data. Anda bisa melacak paket tanpa membuat akun atau membagikan data pribadi.</p>
          </div>
          <div class="feature-grid">
            <article class="feature-card">
              <span class="feature-icon">${icon("shield", "icon")}</span>
              <h3>Data apa adanya</h3>
              <p>Situs tidak membuat status atau riwayat palsu. Jika penyedia tidak mengembalikan data, Anda akan melihat pesan kesalahan.</p>
            </article>
            <article class="feature-card">
              <span class="feature-icon">${icon("clock", "icon")}</span>
              <h3>Timeline dan waktu jelas</h3>
              <p>Riwayat perjalanan ditampilkan dalam urutan peristiwa beserta waktu dan sumber data, saat penyedia menyediakannya.</p>
            </article>
            <article class="feature-card">
              <span class="feature-icon">${icon("external", "icon")}</span>
              <h3>Tautan resmi cadangan</h3>
              <p>Setiap halaman kurir menyediakan tautan pelacakan resmi untuk membandingkan data atau mengajukan klaim.</p>
            </article>
            <article class="feature-card">
              <span class="feature-icon">${icon("lock", "icon")}</span>
              <h3>Privasi terjaga</h3>
              <p>Tanpa akun dan tanpa cookie iklan. Riwayat pencarian terakhir hanya tersimpan di browser Anda dan bisa dihapus.</p>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="direktori-title">
      <div class="container">
        <div class="section-head section-head-row">
          <div>
            <p class="eyebrow">Direktori kurir</p>
            <h2 id="direktori-title">Cek resi semua ekspedisi</h2>
            <p>Pilih kurir untuk membuka panduan dan formulir pelacakan khusus.</p>
          </div>
          <a class="btn btn-outline" href="/kurir/">Lihat direktori lengkap ${icon("arrow", "icon icon-sm")}</a>
        </div>
        <div class="grid grid-3">
          ${COURIERS.map((c) => courierCard(c)).join("")}
        </div>
      </div>
    </section>

    <section class="section section-soft" aria-labelledby="faq-home-title">
      <div class="container faq-layout">
        <div class="section-head">
          <p class="eyebrow">Pertanyaan umum</p>
          <h2 id="faq-home-title">Hal yang sering ditanyakan</h2>
          <p>Belum menemukan jawaban? Baca <a href="/faq/">semua FAQ</a> atau kunjungi halaman <a href="/kontak/">Kontak</a>.</p>
        </div>
        <div class="faq-list">
          ${faqPreview
            .map(
              (f, i) => `<details class="faq-item"${i === 0 ? " open" : ""}>
              <summary>${escapeHtml(f.q)} <span class="faq-plus" aria-hidden="true"></span></summary>
              <p>${escapeHtml(f.a)}</p>
            </details>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="blog-home-title">
      <div class="container">
        <div class="section-head section-head-row">
          <div>
            <p class="eyebrow">Blog &amp; panduan</p>
            <h2 id="blog-home-title">Tips pelacakan paket</h2>
            <p>Panduan singkat untuk membantu Anda memahami resi, status, dan pengiriman.</p>
          </div>
          <a class="btn btn-outline" href="/blog/">Semua artikel ${icon("arrow", "icon icon-sm")}</a>
        </div>
        <div class="grid grid-3">
          ${posts.map((p) => blogCard(p)).join("")}
        </div>
      </div>
    </section>

    <section class="section cta-section" aria-labelledby="cta-title">
      <div class="container">
        <div class="cta-card">
          <div>
            <p class="eyebrow">Siap melacak?</p>
            <h2 id="cta-title">Mulai cek resi paket Anda sekarang</h2>
            <p>Gunakan nomor resi dari Lion Parcel, J&amp;T Cargo, atau kurir lain yang Anda pakai.</p>
          </div>
          <a class="btn btn-primary btn-lg" href="/#lacak">${icon("search", "icon")} Lacak Paket</a>
        </div>
      </div>
    </section>`;

  return layout({
    title,
    description,
    path: "/",
    siteUrl,
    active: "home",
    jsonLd: [faqSchema(faqPreview)],
    body,
  });
}

export function courierPage(courier, siteUrl) {
  const crumbs = [
    { name: "Beranda", path: "/" },
    { name: "Kurir", path: "/kurir/" },
    { name: courier.name, path: `/kurir/${courier.slug}/` },
  ];
  const related = COURIERS.filter((c) => c.code !== courier.code)
    .sort((a, b) => {
      const priority = (x) => (x.code === "lion" || x.code === "jnt_cargo" ? 0 : 1);
      return priority(a) - priority(b);
    })
    .slice(0, 4);
  const description = courier.metaDescription;
  const body = `
    <section class="page-hero">
      <div class="container">
        ${breadcrumbMarkup(crumbs)}
        <div class="page-hero-grid">
          <div>
            <p class="pill"><span class="courier-mark courier-mark-sm courier-accent-${courier.accent}" aria-hidden="true">${escapeHtml(courier.short)}</span> ${escapeHtml(courier.category)}</p>
            <h1>${escapeHtml(courier.h1)}</h1>
            <p class="hero-lead">${escapeHtml(courier.lead)}</p>
            <div class="info-row">
              <div class="info-tile">
                <span class="info-label">${icon("copy", "icon icon-sm")} Format resi</span>
                <strong>${escapeHtml(courier.resiFormat)}</strong>
              </div>
            </div>
            <div class="fallback-box">
              <p>${icon("external", "icon icon-sm")} Ingin membandingkan dengan situs resmi?</p>
              <a class="text-link" href="${escapeHtml(courier.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(courier.officialLabel)} ${icon("arrow", "icon icon-sm")}</a>
            </div>
          </div>
          <div class="tracker-card tracker-card-page">
            <h2 class="tracker-title">Lacak paket ${escapeHtml(courier.name)}</h2>
            ${trackingForm({ selected: courier.code, idPrefix: `courier-${courier.code}` })}
            ${recentSearches()}
            <p class="tracker-disclaimer">${icon("info", "icon icon-sm")} Pelacakan langsung masih tahap uji. Hasil hanya tampil jika penyedia mengembalikan data.</p>
          </div>
        </div>
      </div>
    </section>
    ${resultSection()}

    <section class="section" aria-labelledby="tentang-kurir-title">
      <div class="container article-layout">
        <div class="prose">
          <h2 id="tentang-kurir-title">Tentang ${escapeHtml(courier.name)}</h2>
          ${courier.intro.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
          <h2>Cara cek resi ${escapeHtml(courier.name)}</h2>
          <ol class="prose-steps">
            ${courier.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
          </ol>
          <h2>Tips pelacakan ${escapeHtml(courier.name)}</h2>
          <ul>
            ${courier.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
          </ul>
        </div>
        <aside class="aside-card" aria-label="Informasi singkat">
          <h2>Ringkasan</h2>
          <dl class="summary-list">
            <div><dt>Nama kurir</dt><dd>${escapeHtml(courier.name)}</dd></div>
            <div><dt>Kategori</dt><dd>${escapeHtml(courier.category)}</dd></div>
            <div><dt>Format resi</dt><dd>${escapeHtml(courier.resiFormat)}</dd></div>
          </dl>
          <a class="btn btn-outline btn-block" href="${escapeHtml(courier.officialUrl)}" target="_blank" rel="noopener noreferrer">${icon("external", "icon icon-sm")} Situs resmi ${escapeHtml(courier.name)}</a>
          <p class="aside-note">CekResiKu bukan situs resmi ${escapeHtml(courier.name)}. Untuk klaim dan perubahan pengiriman, hubungi layanan pelanggan resmi.</p>
        </aside>
      </div>
    </section>

    <section class="section section-soft" aria-labelledby="faq-kurir-title">
      <div class="container faq-layout">
        <div class="section-head">
          <p class="eyebrow">FAQ ${escapeHtml(courier.name)}</p>
          <h2 id="faq-kurir-title">Pertanyaan seputar resi ${escapeHtml(courier.name)}</h2>
          <p>Jawaban singkat untuk kendala yang sering muncul saat melacak paket.</p>
        </div>
        <div class="faq-list">
          ${courier.faqs
            .map(
              (f, i) => `<details class="faq-item"${i === 0 ? " open" : ""}>
              <summary>${escapeHtml(f.q)} <span class="faq-plus" aria-hidden="true"></span></summary>
              <p>${escapeHtml(f.a)}</p>
            </details>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="kurir-lain-title">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">Kurir lain</p>
          <h2 id="kurir-lain-title">Cek resi dari kurir lainnya</h2>
        </div>
        <div class="grid grid-4">
          ${related.map((c) => courierCard(c)).join("")}
        </div>
        <p class="section-foot"><a class="text-link" href="/kurir/">Lihat semua 11 kurir ${icon("arrow", "icon icon-sm")}</a></p>
      </div>
    </section>`;

  return layout({
    title: courier.metaTitle,
    description,
    path: `/kurir/${courier.slug}/`,
    siteUrl,
    active: "couriers",
    jsonLd: [
      breadcrumbSchema(crumbs, siteUrl),
      faqSchema(courier.faqs),
      {
        "@type": "WebPage",
        name: courier.metaTitle,
        description,
        url: `${siteUrl}/kurir/${courier.slug}/`,
        inLanguage: "id-ID",
        isPartOf: { "@id": `${siteUrl}/#website` },
      },
    ],
    body,
  });
}

export function couriersIndexPage(siteUrl) {
  const crumbs = [
    { name: "Beranda", path: "/" },
    { name: "Kurir", path: "/kurir/" },
  ];
  const title = "Cek Resi Semua Ekspedisi – Daftar 11 Kurir | CekResiKu";
  const description =
    "Daftar 11 kurir yang bisa dicek resinya di CekResiKu: Lion Parcel, J&T Cargo, JNE, J&T Express, SiCepat, AnterAja, Ninja Xpress, SAP, SPX, ID Express, dan Paxel.";
  const body = `
    <section class="page-hero page-hero-sm">
      <div class="container">
        ${breadcrumbMarkup(crumbs)}
        <div class="narrow-head">
          <p class="pill">${icon("truck", "icon icon-sm")} Direktori kurir</p>
          <h1>Cek Resi Semua Ekspedisi di Indonesia</h1>
          <p class="hero-lead">Pilih kurir untuk membuka halaman pelacakan khusus. Setiap halaman memuat panduan format resi, langkah pelacakan, FAQ, dan tautan resmi kurir.</p>
        </div>
      </div>
    </section>

    <section class="section section-tight">
      <div class="container">
        <div class="grid grid-3">
          ${COURIERS.map((c) => courierCard(c)).join("")}
        </div>
        <div class="notice notice-info">
          ${icon("info", "icon")}
          <div>
            <strong>Status integrasi:</strong> backend sudah disiapkan untuk 11 kode kurir yang terdaftar di penyedia. Pelacakan langsung masih tahap uji dan belum terverifikasi dengan resi nyata, jadi hasil hanya muncul jika penyedia mengembalikan data.
          </div>
        </div>
      </div>
    </section>

    <section class="section section-soft">
      <div class="container article-layout">
        <div class="prose">
          <h2>Bagaimana CekResiKu memilih kurir?</h2>
          <p>Anda bisa memilih <strong>Deteksi otomatis</strong> jika tidak yakin dengan kurir pengirim. Namun, memilih kurir yang tepat membantu saat penyedia membutuhkan kode kurir dan memudahkan kami menampilkan tautan resmi yang sesuai.</p>
          <p>Lion Parcel dan J&amp;T Cargo menjadi prioritas utama karena keduanya paling sering dicari. Kurir lain tersedia di direktori yang sama dan memakai formulir pelacakan yang sama.</p>
          <h2>Kapan memakai situs resmi kurir?</h2>
          <p>Gunakan situs resmi kurir untuk pengaduan, klaim, perubahan alamat, atau memastikan jadwal pengantaran. CekResiKu tidak memiliki akses ke sistem internal kurir dan tidak dapat mengubah status pengiriman.</p>
        </div>
        <aside class="aside-card">
          <h2>Mulai melacak</h2>
          <p>Sudah punya nomor resi? Langsung saja.</p>
          <a class="btn btn-primary btn-block" href="/#lacak">${icon("search", "icon icon-sm")} Buka formulir</a>
          <p class="aside-note">Tidak perlu daftar akun.</p>
        </aside>
      </div>
    </section>`;

  return layout({
    title,
    description,
    path: "/kurir/",
    siteUrl,
    active: "couriers",
    jsonLd: [
      breadcrumbSchema(crumbs, siteUrl),
      {
        "@type": "CollectionPage",
        name: title,
        description,
        url: `${siteUrl}/kurir/`,
        inLanguage: "id-ID",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: COURIERS.length,
          itemListElement: COURIERS.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `Cek Resi ${c.name}`,
            url: `${siteUrl}/kurir/${c.slug}/`,
          })),
        },
      },
    ],
    body,
  });
}

function formatDateId(iso) {
  const months = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember",
  ];
  const d = new Date(`${iso}T00:00:00Z`);
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function stripHtml(html) {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function readingTime(post) {
  const words = stripHtml(post.body).split(" ").length;
  return Math.max(1, Math.round(words / 180));
}

function extractHeadings(body) {
  const headings = [];
  const processed = body.replace(/<h2>(.*?)<\/h2>/g, (_m, text) => {
    const clean = stripHtml(text);
    const id = clean
      .toLowerCase()
      .replaceAll("&amp;", "dan")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    headings.push({ id, text: clean });
    return `<h2 id="${id}">${text}</h2>`;
  });
  return { processed, headings };
}

function blogCard(post) {
  return `<article class="blog-card">
      <div class="blog-card-top">
        <span class="tag">${escapeHtml(post.category)}</span>
        <span class="blog-meta">${readingTime(post)} menit baca</span>
      </div>
      <h3><a class="stretched-link" href="/blog/${post.slug}/">${escapeHtml(post.title)}</a></h3>
      <p>${escapeHtml(post.description)}</p>
      <div class="blog-card-foot">
        <time datetime="${post.date}">${formatDateId(post.date)}</time>
        <span class="card-link" aria-hidden="true">Baca ${icon("arrow", "icon icon-sm")}</span>
      </div>
    </article>`;
}

export function blogIndexPage(siteUrl) {
  const crumbs = [
    { name: "Beranda", path: "/" },
    { name: "Blog", path: "/blog/" },
  ];
  const title = "Blog Cek Resi & Panduan Pengiriman Paket | CekResiKu";
  const description =
    "Panduan cek resi Lion Parcel, J&T Cargo, JNE, dan kurir lain. Baca tips membaca status paket, mengirim barang aman, dan menangani resi tidak ditemukan.";
  const [featured, ...rest] = BLOG_POSTS;
  const body = `
    <section class="page-hero page-hero-sm">
      <div class="container">
        ${breadcrumbMarkup(crumbs)}
        <div class="narrow-head">
          <p class="pill">${icon("box", "icon icon-sm")} Blog &amp; panduan</p>
          <h1>Blog Cek Resi dan Pengiriman Paket</h1>
          <p class="hero-lead">Artikel praktis berbahasa Indonesia tentang cara melacak paket, membaca status resi, dan mengirim barang dengan aman.</p>
        </div>
      </div>
    </section>

    <section class="section section-tight">
      <div class="container">
        <article class="blog-featured">
          <div class="blog-featured-copy">
            <span class="tag">${escapeHtml(featured.category)}</span>
            <h2><a href="/blog/${featured.slug}/">${escapeHtml(featured.title)}</a></h2>
            <p>${escapeHtml(featured.description)}</p>
            <div class="blog-card-foot">
              <span><time datetime="${featured.date}">${formatDateId(featured.date)}</time> · ${readingTime(featured)} menit baca</span>
              <a class="btn btn-primary btn-sm" href="/blog/${featured.slug}/">Baca artikel ${icon("arrow", "icon icon-sm")}</a>
            </div>
          </div>
          <div class="blog-featured-art" aria-hidden="true">
            <div class="art-route">
              <span class="art-node">${icon("box", "icon")}</span>
              <span class="art-line"></span>
              <span class="art-node art-node-end">${icon("check", "icon")}</span>
            </div>
            <p>Panduan pelacakan paket</p>
          </div>
        </article>

        <div class="section-head section-head-row blog-list-head">
          <div>
            <p class="eyebrow">Semua artikel</p>
            <h2>Panduan terbaru</h2>
          </div>
          <p class="muted">${BLOG_POSTS.length} artikel orisinal</p>
        </div>
        <div class="grid grid-3">
          ${rest.map((p) => blogCard(p)).join("")}
        </div>
      </div>
    </section>

    <section class="section section-soft">
      <div class="container narrow">
        <div class="notice notice-info">
          ${icon("info", "icon")}
          <div>Artikel di blog ini bersifat edukatif dan tidak menggantikan ketentuan resmi kurir. Untuk klaim atau pengaduan, selalu hubungi layanan pelanggan resmi kurir terkait.</div>
        </div>
      </div>
    </section>`;

  return layout({
    title,
    description,
    path: "/blog/",
    siteUrl,
    active: "blog",
    jsonLd: [
      breadcrumbSchema(crumbs, siteUrl),
      {
        "@type": "Blog",
        name: "Blog CekResiKu",
        description,
        url: `${siteUrl}/blog/`,
        inLanguage: "id-ID",
        blogPost: BLOG_POSTS.map((p) => ({
          "@type": "BlogPosting",
          headline: p.title,
          url: `${siteUrl}/blog/${p.slug}/`,
          datePublished: p.date,
        })),
      },
    ],
    body,
  });
}

export function blogPostPage(post, siteUrl) {
  const crumbs = [
    { name: "Beranda", path: "/" },
    { name: "Blog", path: "/blog/" },
    { name: post.title, path: `/blog/${post.slug}/` },
  ];
  const { processed, headings } = extractHeadings(post.body);
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category === post.category);
  const fallback = BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category !== post.category);
  const relatedPosts = [...related, ...fallback].slice(0, 3);
  const url = `${siteUrl}/blog/${post.slug}/`;
  const body = `
    <section class="page-hero page-hero-sm">
      <div class="container">
        ${breadcrumbMarkup(crumbs)}
        <div class="article-head">
          <div class="blog-card-top">
            <span class="tag">${escapeHtml(post.category)}</span>
            <span class="blog-meta"><time datetime="${post.date}">${formatDateId(post.date)}</time> · ${readingTime(post)} menit baca</span>
          </div>
          <h1>${escapeHtml(post.title)}</h1>
          <p class="hero-lead">${escapeHtml(post.description)}</p>
        </div>
      </div>
    </section>

    <section class="section section-tight">
      <div class="container article-layout">
        <article class="prose">
          ${processed}
          <div class="article-cta">
            <h2>Siap mengecek paket Anda?</h2>
            <p>Gunakan formulir pelacakan untuk melihat status kiriman dari Lion Parcel, J&amp;T Cargo, atau kurir lain.</p>
            <a class="btn btn-primary" href="/#lacak">${icon("search", "icon icon-sm")} Lacak Paket</a>
          </div>
        </article>
        <aside class="aside-stack">
          ${
            headings.length > 1
              ? `<nav class="aside-card toc" aria-label="Daftar isi">
            <h2>Daftar isi</h2>
            <ol>
              ${headings.map((h) => `<li><a href="#${h.id}">${escapeHtml(h.text)}</a></li>`).join("")}
            </ol>
          </nav>`
              : ""
          }
          <div class="aside-card">
            <h2>Kurir utama</h2>
            <ul class="aside-links">
              <li><a href="/kurir/lion-parcel/">Cek Resi Lion Parcel</a></li>
              <li><a href="/kurir/jt-cargo/">Cek Resi J&amp;T Cargo</a></li>
              <li><a href="/kurir/">Semua kurir</a></li>
              <li><a href="/faq/">FAQ pelacakan</a></li>
            </ul>
          </div>
        </aside>
      </div>
    </section>

    <section class="section section-soft">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">Baca juga</p>
          <h2>Artikel terkait</h2>
        </div>
        <div class="grid grid-3">
          ${relatedPosts.map((p) => blogCard(p)).join("")}
        </div>
      </div>
    </section>`;

  return layout({
    title: `${post.title} | CekResiKu`,
    description: post.description,
    path: `/blog/${post.slug}/`,
    siteUrl,
    active: "blog",
    ogType: "article",
    jsonLd: [
      breadcrumbSchema(crumbs, siteUrl),
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        url,
        mainEntityOfPage: url,
        datePublished: post.date,
        dateModified: post.date,
        inLanguage: "id-ID",
        articleSection: post.category,
        author: { "@type": "Organization", name: SITE.name, url: `${siteUrl}/` },
        publisher: { "@id": `${siteUrl}/#organization` },
        image: `${siteUrl}/assets/img/hero-logistics.jpg`,
      },
    ],
    body,
  });
}

function faqDetails(faqs, openFirst = true) {
  return faqs
    .map(
      (f, i) => `<details class="faq-item"${openFirst && i === 0 ? " open" : ""}${f.id ? ` id="${f.id}"` : ""}>
        <summary>${escapeHtml(f.q)} <span class="faq-plus" aria-hidden="true"></span></summary>
        <p>${escapeHtml(f.a)}</p>
      </details>`,
    )
    .join("");
}

export function faqPage(siteUrl) {
  const crumbs = [
    { name: "Beranda", path: "/" },
    { name: "FAQ", path: "/faq/" },
  ];
  const title = "FAQ Cek Resi – Pertanyaan yang Sering Diajukan | CekResiKu";
  const description =
    "Jawaban atas pertanyaan umum tentang cek resi di CekResiKu: cara melacak, kurir yang didukung, sumber data, status pengujian, privasi, dan resi tidak ditemukan.";
  const faqs = HOME_FAQ.map((f, i) => (i === 4 ? { ...f, id: "status-uji" } : f));
  const body = `
    <section class="page-hero page-hero-sm">
      <div class="container">
        ${breadcrumbMarkup(crumbs)}
        <div class="narrow-head">
          <p class="pill">${icon("chat", "icon icon-sm")} Pusat bantuan</p>
          <h1>Pertanyaan yang Sering Diajukan</h1>
          <p class="hero-lead">Temukan jawaban tentang cara melacak paket, status pengujian pelacakan langsung, sumber data, dan penanganan kendala resi.</p>
        </div>
      </div>
    </section>

    <section class="section section-tight">
      <div class="container faq-layout">
        <div class="faq-list faq-list-full">
          ${faqDetails(faqs, false)}
        </div>
        <aside class="aside-card">
          <h2>Butuh bantuan lain?</h2>
          <p>Jika kendala menyangkut paket fisik, hubungi layanan pelanggan resmi kurir. Untuk pertanyaan tentang situs ini, buka halaman Kontak.</p>
          <div class="aside-actions">
            <a class="btn btn-primary btn-block" href="/kontak/">Buka halaman Kontak</a>
            <a class="btn btn-outline btn-block" href="/kurir/">Pilih kurir</a>
          </div>
        </aside>
      </div>
    </section>`;

  return layout({
    title,
    description,
    path: "/faq/",
    siteUrl,
    active: "faq",
    jsonLd: [breadcrumbSchema(crumbs, siteUrl), faqSchema(faqs)],
    body,
  });
}

export function aboutPage(siteUrl) {
  const crumbs = [
    { name: "Beranda", path: "/" },
    { name: "Tentang Kami", path: "/tentang-kami/" },
  ];
  const title = "Tentang CekResiKu – Situs Pelacak Paket Independen";
  const description =
    "CekResiKu adalah situs pelacak paket independen asal Indonesia. Pelajari tujuan, sumber data, batasan layanan, dan komitmen kami menampilkan data apa adanya.";
  const body = `
    <section class="page-hero page-hero-sm">
      <div class="container">
        ${breadcrumbMarkup(crumbs)}
        <div class="narrow-head">
          <p class="pill">${icon("box", "icon icon-sm")} Tentang kami</p>
          <h1>Tentang CekResiKu</h1>
          <p class="hero-lead">CekResiKu adalah situs pelacak paket independen yang dibuat untuk membantu orang di Indonesia mengecek status kiriman dengan cara yang sederhana dan jujur.</p>
        </div>
      </div>
    </section>

    <section class="section section-tight">
      <div class="container article-layout">
        <div class="prose">
          <h2>Misi kami</h2>
          <p>Mengecek resi seharusnya tidak rumit. Kami merancang satu formulir yang bisa dipakai untuk beberapa kurir, dengan penekanan pada Lion Parcel dan J&amp;T Cargo sebagai kurir utama. Tujuannya sederhana: membantu Anda menemukan informasi pengiriman dengan cepat tanpa membuat akun.</p>
          <h2>Dari mana data berasal?</h2>
          <p>Data pelacakan diambil melalui backend CekResiKu dari penyedia pelacakan pihak ketiga, yaitu api.co.id sebagai penyedia utama dan BinderByte sebagai cadangan bila dikonfigurasi. Kunci API hanya disimpan di server dan tidak pernah dikirim ke browser.</p>
          <p>Kami tidak membuat status, riwayat, atau waktu pembaruan secara manual. Jika penyedia tidak mengembalikan data, halaman akan menampilkan pesan yang menjelaskan hal itu.</p>
          <h2>Status pengujian pelacakan langsung</h2>
          <p>Pelacakan langsung masih berstatus uji. Sampai versi ini, kami belum memverifikasi hasil dengan nomor resi nyata dari semua kurir dan belum menerima izin tertulis untuk penggunaan pada situs publik. Karena itu, hasil pelacakan selalu disertai catatan sumber dan tidak boleh dianggap sebagai satu-satunya rujukan.</p>
          <h2>Independensi</h2>
          <p>CekResiKu tidak berafiliasi dengan Lion Parcel, J&amp;T Cargo, atau kurir lain yang tercantum. Semua nama dan merek dagang adalah milik pemiliknya masing-masing. Kami tidak menangani klaim, pengembalian dana, atau perubahan alamat pengiriman.</p>
          <h2>Prinsip editorial</h2>
          <ul>
            <li>Menulis panduan dalam bahasa yang mudah dipahami.</li>
            <li>Tidak menjanjikan hasil yang belum terbukti.</li>
            <li>Selalu menyediakan tautan resmi kurir sebagai pembanding.</li>
            <li>Menghormati privasi pengguna dengan tidak mewajibkan akun.</li>
          </ul>
          <h2>Hubungi kami</h2>
          <p>Punya pertanyaan, masukan, atau menemukan kesalahan informasi? Buka halaman <a href="/kontak/">Kontak</a> atau baca <a href="/faq/">FAQ</a> terlebih dahulu.</p>
        </div>
        <aside class="aside-card">
          <h2>Ringkasan</h2>
          <dl class="summary-list">
            <div><dt>Jenis situs</dt><dd>Pelacak paket independen</dd></div>
            <div><dt>Fokus utama</dt><dd>Lion Parcel &amp; J&amp;T Cargo</dd></div>
            <div><dt>Kurir terdaftar</dt><dd>11 kurir</dd></div>
            <div><dt>Biaya</dt><dd>Gratis, tanpa akun</dd></div>
          </dl>
          <a class="btn btn-primary btn-block" href="/#lacak">${icon("search", "icon icon-sm")} Coba lacak paket</a>
        </aside>
      </div>
    </section>`;

  return layout({
    title,
    description,
    path: "/tentang-kami/",
    siteUrl,
    active: "about",
    jsonLd: [
      breadcrumbSchema(crumbs, siteUrl),
      {
        "@type": "AboutPage",
        name: "Tentang CekResiKu",
        description,
        url: `${siteUrl}/tentang-kami/`,
        inLanguage: "id-ID",
        about: { "@id": `${siteUrl}/#organization` },
      },
    ],
    body,
  });
}

export function contactPage(siteUrl, contactEmail = "") {
  const crumbs = [
    { name: "Beranda", path: "/" },
    { name: "Kontak", path: "/kontak/" },
  ];
  const title = "Hubungi CekResiKu – Kontak & Bantuan";
  const description =
    "Hubungi pengelola CekResiKu untuk pertanyaan, masukan, atau laporan kesalahan informasi. Sertakan tautan halaman terkait agar mudah kami periksa.";
  const hasEmail = Boolean(contactEmail);
  const emailBlock = hasEmail
    ? `<div class="contact-card">
          <span class="feature-icon">${icon("mail", "icon")}</span>
          <h2>Kirim email</h2>
          <p>Untuk pertanyaan tentang situs, masukan konten, atau laporan kesalahan, kirim email ke alamat berikut:</p>
          <p><a class="btn btn-primary" href="mailto:${escapeHtml(contactEmail)}">${icon("mail", "icon icon-sm")} ${escapeHtml(contactEmail)}</a></p>
          <p class="muted">Kami tidak dapat memproses klaim paket atau perubahan alamat pengiriman. Hubungi kurir resmi untuk hal tersebut.</p>
        </div>`
    : `<div class="contact-card">
          <span class="feature-icon">${icon("mail", "icon")}</span>
          <h2>Email kontak</h2>
          <div class="notice notice-warn">${icon("info", "icon")}<div>${escapeHtml(SITE.emailFallbackNote)}</div></div>
          <p>Sebelum situs dipublikasikan, pengelola perlu mengatur alamat email kontak pada konfigurasi build (<code>CONTACT_EMAIL</code>). Halaman ini tidak menampilkan alamat email palsu.</p>
        </div>`;
  const body = `
    <section class="page-hero page-hero-sm">
      <div class="container">
        ${breadcrumbMarkup(crumbs)}
        <div class="narrow-head">
          <p class="pill">${icon("chat", "icon icon-sm")} Kontak</p>
          <h1>Hubungi CekResiKu</h1>
          <p class="hero-lead">Kami terbuka untuk pertanyaan, masukan, dan laporan tentang konten situs. Untuk urusan paket fisik, gunakan kanal resmi kurir.</p>
        </div>
      </div>
    </section>

    <section class="section section-tight">
      <div class="container">
        <div class="grid grid-2 contact-grid">
          ${emailBlock}
          <div class="contact-card">
            <span class="feature-icon">${icon("truck", "icon")}</span>
            <h2>Masalah dengan paket?</h2>
            <p>CekResiKu tidak memiliki akses ke data internal kurir. Untuk paket terlambat, rusak, hilang, atau salah alamat, hubungi layanan pelanggan resmi kurir dengan nomor resi Anda.</p>
            <ul class="check-list">
              <li>${icon("check", "icon icon-sm")} Siapkan nomor resi dan bukti kirim</li>
              <li>${icon("check", "icon icon-sm")} Catat kronologi singkat kejadian</li>
              <li>${icon("check", "icon icon-sm")} Gunakan tautan resmi di halaman kurir</li>
            </ul>
            <a class="btn btn-outline" href="/kurir/">Buka daftar kurir ${icon("arrow", "icon icon-sm")}</a>
          </div>
        </div>
        <div class="notice notice-info contact-note">
          ${icon("info", "icon")}
          <div>Sebelum mengirim pesan, periksa <a href="/faq/">FAQ</a>. Sebagian besar pertanyaan tentang resi tidak ditemukan, sumber data, dan status pengujian sudah dijawab di sana.</div>
        </div>
      </div>
    </section>`;

  return layout({
    title,
    description,
    path: "/kontak/",
    siteUrl,
    active: "contact",
    jsonLd: [
      breadcrumbSchema(crumbs, siteUrl),
      {
        "@type": "ContactPage",
        name: "Hubungi CekResiKu",
        description,
        url: `${siteUrl}/kontak/`,
        inLanguage: "id-ID",
      },
    ],
    body,
  });
}

function legalPage({ siteUrl, path, h1, lead, metaTitle, metaDescription, active, sections }) {
  const crumbs = [
    { name: "Beranda", path: "/" },
    { name: h1, path },
  ];
  const body = `
    <section class="page-hero page-hero-sm">
      <div class="container">
        ${breadcrumbMarkup(crumbs)}
        <div class="narrow-head">
          <p class="pill">${icon("shield", "icon icon-sm")} Informasi legal</p>
          <h1>${escapeHtml(h1)}</h1>
          <p class="hero-lead">${escapeHtml(lead)}</p>
          <p class="legal-updated">Terakhir diperbarui: 17 Desember 2026</p>
        </div>
      </div>
    </section>
    <section class="section section-tight">
      <div class="container article-layout">
        <div class="prose">
          ${sections
            .map(
              (s) => `<h2>${escapeHtml(s.h)}</h2>${s.p
                .map((p) => `<p>${p}</p>`)
                .join("")}${s.list ? `<ul>${s.list.map((li) => `<li>${li}</li>`).join("")}</ul>` : ""}`,
            )
            .join("")}
        </div>
        <aside class="aside-card">
          <h2>Tautan terkait</h2>
          <ul class="aside-links">
            <li><a href="/kebijakan-privasi/">Kebijakan Privasi</a></li>
            <li><a href="/syarat-ketentuan/">Syarat &amp; Ketentuan</a></li>
            <li><a href="/tentang-kami/">Tentang Kami</a></li>
            <li><a href="/kontak/">Kontak</a></li>
          </ul>
        </aside>
      </div>
    </section>`;
  return layout({
    title: metaTitle,
    description: metaDescription,
    path,
    siteUrl,
    active,
    jsonLd: [breadcrumbSchema(crumbs, siteUrl)],
    body,
  });
}

export function privacyPage(siteUrl) {
  return legalPage({
    siteUrl,
    path: "/kebijakan-privasi/",
    h1: "Kebijakan Privasi",
    lead: "Kebijakan ini menjelaskan data apa yang diproses saat Anda memakai CekResiKu, untuk apa data dipakai, dan pilihan yang Anda miliki.",
    metaTitle: "Kebijakan Privasi | CekResiKu",
    metaDescription:
      "Kebijakan Privasi CekResiKu: data yang diproses saat melacak paket, penggunaan riwayat lokal di browser, penyedia pihak ketiga, dan hak pengguna.",
    sections: [
      {
        h: "1. Ruang lingkup",
        p: [
          "Kebijakan ini berlaku untuk situs CekResiKu. Situs ini adalah layanan pelacak paket independen dan tidak berafiliasi dengan kurir mana pun.",
          "Dengan memakai situs, Anda menyetujui pemrosesan data sebagaimana dijelaskan di halaman ini.",
        ],
      },
      {
        h: "2. Data yang diproses",
        p: [
          "Saat Anda mengecek resi, nomor resi dan pilihan kurir dikirim ke server CekResiKu untuk diteruskan ke penyedia pelacakan. Nomor resi bukan data akun dan kami tidak meminta nama, email, atau nomor telepon.",
          "Server dapat mencatat data teknis standar seperti alamat IP, waktu permintaan, dan jenis peramban untuk keamanan serta pemecahan masalah.",
        ],
      },
      {
        h: "3. Data yang disimpan di browser",
        p: [
          "Riwayat pencarian terakhir disimpan di penyimpanan lokal browser Anda. Data ini tidak dikirim ke server kami dan tidak dipakai untuk iklan.",
          "Anda dapat menghapus riwayat melalui tombol Hapus riwayat pada formulir atau dengan membersihkan data situs di browser.",
        ],
      },
      {
        h: "4. Penyedia pihak ketiga",
        p: [
          "Nomor resi diteruskan ke penyedia pelacakan yang dikonfigurasi di server, seperti api.co.id atau BinderByte. Penyedia tersebut memproses permintaan sesuai kebijakan privasi mereka masing-masing.",
          "Kami tidak menjual data pengguna. Kunci API disimpan di server dan tidak pernah dikirim ke browser.",
        ],
      },
      {
        h: "5. Cookie dan analitik",
        p: [
          "Situs versi ini tidak memakai cookie iklan, pixel pelacak, atau layanan analitik pihak ketiga. Penyimpanan lokal hanya dipakai untuk riwayat pencarian di browser Anda.",
        ],
      },
      {
        h: "6. Keamanan dan retensi",
        p: [
          "Kami membatasi akses ke konfigurasi server dan memakai koneksi HTTPS saat situs dipublikasikan. Hasil pelacakan dapat disimpan sementara di memori server untuk mengurangi panggilan ke penyedia dan tidak ditampilkan sebagai halaman publik yang dapat diindeks.",
          "Karena kami tidak membuat akun pengguna, kami tidak menyimpan profil yang dapat dihapus berdasarkan permintaan akun.",
        ],
      },
      {
        h: "7. Hak Anda dan perubahan",
        p: [
          "Anda dapat meminta informasi tentang pemrosesan data dengan menghubungi pengelola melalui halaman Kontak. Jika alamat email kontak belum diatur, halaman Kontak akan menjelaskan hal tersebut.",
          "Kebijakan ini dapat diperbarui jika fitur atau penyedia berubah. Tanggal pembaruan ditampilkan di bagian atas halaman.",
        ],
      },
    ],
  });
}

export function termsPage(siteUrl) {
  return legalPage({
    siteUrl,
    path: "/syarat-ketentuan/",
    h1: "Syarat dan Ketentuan Penggunaan",
    lead: "Dengan memakai CekResiKu, Anda memahami bahwa situs ini adalah layanan pelacak independen dengan batasan tertentu.",
    metaTitle: "Syarat dan Ketentuan Penggunaan | CekResiKu",
    metaDescription:
      "Syarat dan Ketentuan CekResiKu: sifat layanan independen, sumber data pihak ketiga, batasan tanggung jawab, dan penggunaan yang diperbolehkan.",
    sections: [
      {
        h: "1. Penerimaan syarat",
        p: [
          "Dengan mengakses atau memakai CekResiKu, Anda menyetujui syarat ini. Jika tidak setuju, jangan gunakan situs.",
        ],
      },
      {
        h: "2. Sifat layanan",
        p: [
          "CekResiKu membantu menampilkan data pelacakan yang dikembalikan oleh penyedia pihak ketiga. Situs ini tidak berafiliasi dengan, tidak mewakili, dan tidak memiliki izin resmi dari kurir mana pun kecuali dinyatakan lain secara tertulis.",
          "Pelacakan langsung masih berstatus uji dan belum diverifikasi dengan resi nyata untuk semua kurir. Kami tidak menjamin bahwa setiap nomor resi akan menghasilkan data.",
        ],
      },
      {
        h: "3. Penggunaan yang diperbolehkan",
        p: ["Anda boleh memakai situs untuk mengecek paket milik sendiri atau paket yang Anda berhak pantau."],
        list: [
          "Dilarang memakai situs untuk memantau orang lain tanpa izin.",
          "Dilarang mengirim permintaan otomatis dalam jumlah berlebihan atau mencoba mengganggu layanan.",
          "Dilarang menyalin konten situs secara massal untuk kepentingan komersial tanpa izin.",
        ],
      },
      {
        h: "4. Sumber data dan ketidakpastian",
        p: [
          "Data berasal dari penyedia pelacakan dan dapat tertunda, tidak lengkap, atau berbeda dari situs resmi kurir. Status dan waktu yang tampil adalah informasi dari penyedia, bukan pernyataan resmi kurir.",
          "Untuk keputusan penting seperti klaim, pengembalian dana, atau tindakan hukum, selalu rujuk ke situs dan layanan pelanggan resmi kurir.",
        ],
      },
      {
        h: "5. Batasan tanggung jawab",
        p: [
          "CekResiKu tidak bertanggung jawab atas kerugian yang timbul dari pengiriman paket, keterlambatan, kehilangan, atau kerusakan barang. Kami juga tidak bertanggung jawab atas gangguan layanan penyedia pihak ketiga.",
          "Situs disediakan apa adanya tanpa jaminan ketersediaan atau ketepatan data.",
        ],
      },
      {
        h: "6. Kekayaan intelektual",
        p: [
          "Nama, logo, dan merek dagang kurir adalah milik pemiliknya masing-masing. Konten asli CekResiKu, seperti teks panduan dan desain halaman, dilindungi oleh ketentuan yang berlaku.",
        ],
      },
      {
        h: "7. Perubahan dan kontak",
        p: [
          "Kami dapat mengubah syarat ini sewaktu-waktu. Versi terbaru selalu ditampilkan di halaman ini.",
          "Pertanyaan tentang syarat ini dapat disampaikan melalui halaman Kontak.",
        ],
      },
    ],
  });
}

export function notFoundPage(siteUrl) {
  const title = "Halaman Tidak Ditemukan (404) | CekResiKu";
  const description = "Halaman yang Anda cari tidak tersedia. Gunakan formulir pelacakan atau kembali ke beranda CekResiKu.";
  const body = `
    <section class="page-hero page-hero-sm not-found">
      <div class="container narrow-head">
        <p class="error-code" aria-hidden="true">404</p>
        <h1>Halaman tidak ditemukan</h1>
        <p class="hero-lead">Maaf, halaman yang Anda cari tidak tersedia atau sudah dipindahkan. Periksa kembali alamatnya, atau mulai dari tautan berikut.</p>
        <div class="not-found-actions">
          <a class="btn btn-primary" href="/">Kembali ke beranda</a>
          <a class="btn btn-outline" href="/kurir/">Pilih kurir</a>
          <a class="btn btn-ghost" href="/blog/">Baca blog</a>
        </div>
      </div>
    </section>
    <section class="section section-tight">
      <div class="container narrow">
        <div class="tracker-card">
          <h2 class="tracker-title">Cek resi langsung di sini</h2>
          ${trackingForm({ selected: "", idPrefix: "nf" })}
          ${recentSearches()}
        </div>
      </div>
    </section>
    <section class="section section-soft">
      <div class="container">
        <div class="section-head section-head-center">
          <p class="eyebrow">Tautan populer</p>
          <h2>Mungkin Anda mencari</h2>
        </div>
        <div class="grid grid-3">
          ${["lion", "jnt_cargo", "jne"].map((code) => courierCard(COURIER_BY_CODE[code])).join("")}
        </div>
      </div>
    </section>`;
  return layout({
    title,
    description,
    path: "/404/",
    siteUrl,
    noindex: true,
    jsonLd: [],
    body,
  });
}
