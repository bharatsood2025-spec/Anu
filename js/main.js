/* Builds the page from SITE (js/site-data.js). You normally don't need to edit this file. */
(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rupees = (n) => "₹" + Number(n).toLocaleString("en-IN");
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : ""), SITE);

  /* ---------- Icons ---------- */
  const ICONS = {
    diamond: '<svg viewBox="0 0 48 48"><path d="M14 8h20l8 11-18 21L6 19z"/><path d="M6 19h36M18 8l-4 11 10 21 10-21-4-11"/></svg>',
    sparkle: '<svg viewBox="0 0 48 48"><path d="M24 4l3 14 14 3-14 3-3 14-3-14-14-3 14-3z"/><path d="M38 6v6M35 9h6M10 34v6M7 37h6"/></svg>',
    heart: '<svg viewBox="0 0 48 48"><path d="M24 40S6 29 6 17a9 9 0 0118-3 9 9 0 0118 3c0 12-18 23-18 23z"/></svg>',
    gift: '<svg viewBox="0 0 48 48"><rect x="7" y="18" width="34" height="8"/><path d="M10 26v16h28V26M24 18v24M24 18c-4-8-13-8-11-2 1 3 11 2 11 2zM24 18c4-8 13-8 11-2-1 3-11 2-11 2z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.8 11.9 11.9 0 004.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 001.8-1.3 2.3 2.3 0 00.2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>',
    sparkleFill: '<svg viewBox="0 0 24 24"><path d="M12 0l2.2 9.8L24 12l-9.8 2.2L12 24l-2.2-9.8L0 12l9.8-2.2z"/></svg>',
  };
  let phIndex = 0;
  const media = (src, alt, badge) =>
    `<div class="media">${
      src
        ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`
        : `<div class="placeholder alt-${phIndex++ % 3}" role="img" aria-label="${esc(alt)} — photo coming soon">${ICONS.diamond}</div>`
    }${badge ? `<span class="badge">${esc(badge)}</span>` : ""}</div>`;

  /* ---------- Simple text fields (data-bind="path.in.SITE") ---------- */
  document.querySelectorAll("[data-bind]").forEach((el) => (el.textContent = get(el.dataset.bind) || ""));
  document.title = `${SITE.name} — ${SITE.tagline}`;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Hero ---------- */
  const hero = SITE.hero || {};
  $("#hero-points").innerHTML = (hero.points || []).map((p) => `<span class="nowrap">${esc(p)}</span>`).join('<span class="dot">·</span>');
  if (hero.image) {
    const h = $("#hero");
    h.classList.add("has-image");
    h.style.backgroundImage = `url("${encodeURI(hero.image)}")`;
  } else {
    // decorative sparkles while there is no hero photo
    const spots = [[62, 18, 22], [74, 62, 14], [86, 30, 30], [56, 72, 12], [92, 75, 18], [68, 40, 10], [80, 12, 12]];
    $(".hero-sparkles").innerHTML = spots
      .map(([x, y, s], i) => ICONS.sparkleFill.replace("<svg", `<svg style="left:${x}%;top:${y}%;width:${s}px;animation-delay:${i * 0.45}s"`))
      .join("");
  }

  /* ---------- Features ---------- */
  $("#features").innerHTML = (SITE.features || [])
    .map((f) => `<div class="feature">${ICONS[f.icon] || ICONS.diamond}<h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div>`)
    .join("");

  /* Every buy/register button carries an index into this list */
  const payables = [];
  const payButton = (item, label, cls, disabledLabel) => {
    if (disabledLabel) return `<button class="btn ${cls}" disabled>${esc(disabledLabel)}</button>`;
    payables.push(item);
    return `<button class="btn ${cls}" data-pay="${payables.length - 1}">${esc(label)}</button>`;
  };

  /* ---------- Products ---------- */
  const products = SITE.products || [];
  $("#products-list").innerHTML = products.length
    ? products
        .map(
          (p) => `
      <article class="product">
        ${media(p.image, p.name, p.badge)}
        <div class="product-body">
          <h3>${esc(p.name)}</h3>
          <p class="product-price">${rupees(p.price)}</p>
          <p class="product-sub">${esc(p.subtitle)}</p>
          ${payButton({ kind: "Kit order", title: p.name, price: p.price, payLink: p.payLink }, "Buy Now", "btn-outline small", p.soldOut && "Sold Out")}
        </div>
      </article>`
        )
        .join("")
    : `<p class="empty">New kits coming soon.</p>`;

  /* ---------- Events (past ones hidden automatically) ---------- */
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const asDate = (d) => new Date(d + "T00:00:00");
  const upcoming = (SITE.events || []).filter((e) => asDate(e.date) >= today).sort((a, b) => a.date.localeCompare(b.date));
  const shortDate = (d) => asDate(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" }).toUpperCase();
  const longDate = (d) => asDate(d).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric" });

  $("#events-list").innerHTML = upcoming.length
    ? upcoming
        .map((e) => {
          const left = e.seatsLeft === "" || e.seatsLeft == null ? "" : Number(e.seatsLeft);
          return `
      <article class="event">
        ${media(e.image, e.title, left !== "" && left > 0 && left <= 5 ? `Only ${left} left` : "")}
        <div class="event-body">
          <span class="event-date">${esc(shortDate(e.date))} · ${esc(e.time)}</span>
          <h3>${esc(e.title)}</h3>
          <p class="event-meta">${esc(e.city)}${e.venue ? ` — ${esc(e.venue)}` : ""}</p>
          <div class="event-foot">
            <span class="event-price">${rupees(e.price)}${e.memberPrice ? `<small>Members ${rupees(e.memberPrice)}</small>` : ""}</span>
            ${payButton(
              { kind: "Event registration", title: e.title, price: e.price, payLink: e.payLink, extra: `${longDate(e.date)}, ${e.time} · ${e.city}` },
              "Register →", "btn-black small", left === 0 && "Sold Out"
            )}
          </div>
        </div>
      </article>`;
        })
        .join("")
    : `<p class="empty">New events are being planned — follow us on Instagram for updates!</p>`;

  const track = $("#events-list");
  document.querySelectorAll("[data-scroll]").forEach((b) =>
    b.addEventListener("click", () => track.scrollBy({ left: Number(b.dataset.scroll) * 290, behavior: "smooth" }))
  );

  /* ---------- Membership ---------- */
  const m = SITE.membership;
  if (m) {
    $("#membership-card").innerHTML = `
      <div class="member">
        <div class="member-left">
          <p class="eyebrow">${esc(m.eyebrow)}</p>
          <h2>${esc(m.title)}</h2>
          <p>${esc(m.text)}</p>
          <p class="member-price">${rupees(m.price)} <span>/ ${esc(m.period)}</span></p>
        </div>
        <div class="member-right">
          <ul class="benefits">${(m.benefits || []).map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
          ${payButton({ kind: "Membership", title: m.title, price: m.price, payLink: m.payLink, extra: `Valid for 1 ${m.period}` }, "Become a Member", "btn-pink full")}
        </div>
      </div>`;
  }

  /* ---------- Gallery ---------- */
  const gallery = SITE.gallery || [];
  $("#gallery-list").innerHTML = gallery.length
    ? gallery
        .map((g) =>
          g.type === "youtube"
            ? `<figure class="video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(g.id)}" title="${esc(g.caption || "Video")}" loading="lazy" allowfullscreen></iframe></figure>`
            : `<figure><img src="${esc(g.src)}" alt="${esc(g.caption || "Gem Art Club moment")}" loading="lazy">${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ""}</figure>`
        )
        .join("")
    : Array.from({ length: 5 }, (_, i) =>
        `<figure class="soon"><div class="placeholder alt-${i % 3}" aria-hidden="true">${ICONS.sparkle}</div>${i === 2 ? "<figcaption>coming soon</figcaption>" : ""}</figure>`
      ).join("");

  /* ---------- FAQ ---------- */
  $("#faq-list").innerHTML = (SITE.faq || [])
    .map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`)
    .join("");

  /* ---------- Contact ---------- */
  const c = SITE.contact || {};
  const waLink = (text) => `https://wa.me/${encodeURIComponent(c.whatsapp || "")}${text ? "?text=" + encodeURIComponent(text) : ""}`;
  $("#contact-info").innerHTML = [
    c.whatsapp && `<a href="${esc(waLink("Hi Gem Art Club!"))}" target="_blank" rel="noopener">WhatsApp</a>`,
    c.instagram && `<a href="${esc(c.instagram)}" target="_blank" rel="noopener">Instagram</a>`,
    c.email && `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`,
    c.phone && `<a href="tel:${esc(c.phone.replace(/\s/g, ""))}">${esc(c.phone)}</a>`,
    c.city && `<span>${esc(c.city)}</span>`,
  ].filter(Boolean).join("");

  const insta = $("#insta-link");
  if (c.instagram) insta.href = c.instagram;
  else insta.remove();

  const wa = $("#wa-float");
  if (c.whatsapp) {
    wa.href = waLink("Hi Gem Art Club!");
    wa.innerHTML = ICONS.whatsapp;
  } else wa.remove();

  /* ---------- Payments ---------- */
  const modal = $("#pay-modal");
  const pay = SITE.payments || {};
  let current = null;

  document.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-pay]");
    if (!btn) return;
    const item = payables[Number(btn.dataset.pay)];
    if (item.payLink) {
      // Razorpay (or any) payment page set → go straight there.
      window.open(item.payLink, "_blank", "noopener");
      return;
    }
    current = item;
    $("#pay-kind").textContent = item.kind;
    $("#pay-title").textContent = item.title;
    $("#pay-extra").textContent = item.extra || "";
    $("#pay-amount").textContent = rupees(item.price);
    $("#pay-upi").textContent = pay.upiId;
    const qr = $("#pay-qr");
    qr.hidden = true; // shown only once the QR image actually loads
    if (pay.qrImage) {
      qr.onload = () => (qr.hidden = false);
      qr.src = pay.qrImage;
    }
    const note = `${item.kind}: ${item.title}`.slice(0, 50);
    $("#pay-upi-link").href =
      `upi://pay?pa=${encodeURIComponent(pay.upiId)}&pn=${encodeURIComponent(pay.upiName || SITE.name)}` +
      `&am=${encodeURIComponent(item.price)}&cu=INR&tn=${encodeURIComponent(note)}`;
    modal.hidden = false;
    modal.querySelector("input").focus();
  });

  const closeModal = () => {
    modal.hidden = true;
    $("#pay-form").reset();
  };

  $("#pay-form").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    const msg =
      `Hi ${SITE.name}! I have paid ${rupees(current.price)} via UPI.\n\n` +
      `${current.kind}: ${current.title}${current.extra ? "\n" + current.extra : ""}\n` +
      `Name: ${f.get("name")}\nPhone: ${f.get("phone")}\n\n(Attaching payment screenshot)`;
    window.open(waLink(msg), "_blank", "noopener");
    closeModal();
  });
  modal.querySelector(".modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => e.target === modal && closeModal());
  document.addEventListener("keydown", (e) => e.key === "Escape" && !modal.hidden && closeModal());

  /* ---------- Mobile menu ---------- */
  const header = $(".header");
  const toggle = $(".nav-toggle");
  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  header.addEventListener("click", (e) => {
    if (e.target.closest(".nav a")) {
      header.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
})();
