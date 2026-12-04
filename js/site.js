/* Renders the site from the JSON files in content/.
   To change text, edit those files (or use the Pages CMS editor); this script needs no changes. */

const FILES = ["profile", "interests", "direction", "now", "projects", "experience", "education", "skills", "certifications", "awards"];

/* ---------- helpers ---------- */
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const paras = (s) => String(s ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join("");
const has = (s) => typeof s === "string" && s.trim() !== "" && s.trim() !== "#";
const $ = (sel) => document.querySelector(sel);
const fill = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };

async function loadContent() {
  const entries = await Promise.all(FILES.map(async (name) => {
    try {
      const res = await fetch(`content/${name}.json`, { cache: "no-cache" });
      if (!res.ok) throw new Error(res.status);
      return [name, await res.json()];
    } catch (err) {
      console.warn(`Could not load content/${name}.json`, err);
      return [name, null];
    }
  }));
  return Object.fromEntries(entries);
}

/* ---------- theme ---------- */
function initTheme() {
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { /* storage unavailable */ }
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const apply = (t) => {
    root.dataset.theme = t;
    const btn = $("#themeBtn");
    if (btn) btn.textContent = t === "dark" ? "Light" : "Dark";
  };
  apply(saved || (prefersDark ? "dark" : "light"));
  $("#themeBtn")?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
    window.dispatchEvent(new Event("themechange"));
  });
}

/* ---------- shared pieces ---------- */
function linksHtml(p) {
  const l = p.links || {};
  const items = [
    has(p.email) && `<li><a href="mailto:${esc(p.email)}">Email</a></li>`,
    has(l.github) && `<li><a href="${esc(l.github)}">GitHub</a></li>`,
    has(l.linkedin) && `<li><a href="${esc(l.linkedin)}">LinkedIn</a></li>`,
    has(l.kaggle) && `<li><a href="${esc(l.kaggle)}">Kaggle</a></li>`,
    has(l.huggingface) && `<li><a href="${esc(l.huggingface)}">Hugging Face</a></li>`,
    has(l.cv_pdf) && `<li><a href="${esc(l.cv_pdf)}">CV (PDF)</a></li>`,
  ].filter(Boolean);
  return items.join("");
}

function renderFooter(p) {
  if (!p) return;
  fill("#footerContact", `
    <p><a class="contact-email" href="mailto:${esc(p.email)}">${esc(p.email)}</a></p>
    <p>${esc(p.location)}</p>
    <ul class="link-row">${linksHtml({ ...p, email: "" })}</ul>`);
  fill("#footerYear", `© ${new Date().getFullYear()} ${esc(p.name)}`);
}

function projectHtml(pr, idx) {
  const id = `more-${idx}`;
  const meta = [pr.context, pr.year].filter(has).map(esc).join(", ");
  const actions = [
    `<button class="details-btn" type="button" aria-expanded="false" aria-controls="${id}">Read more</button>`,
    has(pr.code_url) && `<a href="${esc(pr.code_url)}">Code</a>`,
    has(pr.document) && `<a href="${esc(pr.document)}">PDF</a>`,
    has(pr.report_url) && `<a href="${esc(pr.report_url)}">Report</a>`,
  ].filter(Boolean).join("");
  return `
    <article class="project" data-category="${esc(pr.category)}">
      <div class="project-thumb">${has(pr.image) ? `<img src="${esc(pr.image)}" alt="" loading="lazy">` : ""}</div>
      <div>
        <h3>${esc(pr.title)}</h3>
        ${meta ? `<p class="context">${meta}</p>` : ""}
        <p>${esc(pr.summary)}</p>
        <div class="project-actions">${actions}</div>
        <div class="project-more" id="${id}" hidden>
          ${has(pr.details) ? `<h4>What I did</h4>${paras(pr.details)}` : ""}
          ${has(pr.results) ? `<h4>Results</h4>${paras(pr.results)}` : ""}
          ${(pr.tags || []).length ? `<ul class="tags">${pr.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        </div>
      </div>
    </article>`;
}

function wireDetails(root) {
  root.querySelectorAll(".details-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      btn.textContent = open ? "Read more" : "Show less";
      panel.hidden = open;
    });
  });
}

/* ---------- pages ---------- */
function renderHome(c) {
  const p = c.profile;
  if (p) {
    document.title = `${p.name}`;
    fill("#name", esc(p.name));
    fill("#role", esc(p.role));
    fill("#intro", esc(p.intro));
    fill("#heroLinks", linksHtml(p));
    fill("#about", `
      ${has(p.photo) ? `<img src="${esc(p.photo)}" alt="Portrait of ${esc(p.name)}">` : "<span></span>"}
      <div>${paras(p.bio)}
        ${has(p.languages) ? `<p class="meta-line">Languages: ${esc(p.languages)}</p>` : ""}
      </div>`);
    fill("#status", has(p.status) ? esc(p.status) : "");
  }
  if (c.interests) {
    fill("#interests", c.interests.map((i) => `<div class="interest"><h3>${esc(i.title)}</h3>${paras(i.text)}</div>`).join("")
      + (c.direction && has(c.direction.text) ? `<p class="direction">${esc(c.direction.text)}</p>` : ""));
  }
  if (c.projects) {
    const featured = c.projects.filter((pr) => pr.featured);
    fill("#featured", (featured.length ? featured : c.projects.slice(0, 3)).map(projectHtml).join(""));
    wireDetails($("#featured"));
  }
  if (c.now) fill("#now", c.now.map((n) => `<li>${esc(n.text)}</li>`).join(""));
}

function renderProjects(c) {
  if (!c.projects) return;
  const cats = [...new Set(c.projects.map((p) => p.category).filter(has))];
  const filters = $("#filters");
  const list = $("#projectList");
  const draw = (cat) => {
    const shown = cat === "All" ? c.projects : c.projects.filter((p) => p.category === cat);
    list.innerHTML = shown.map(projectHtml).join("");
    wireDetails(list);
    filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
  };
  filters.innerHTML = ["All", ...cats].map((cat) => `<button type="button" data-cat="${esc(cat)}">${esc(cat)}</button>`).join("");
  filters.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) draw(b.dataset.cat); });
  draw("All");
}

function renderCV(c) {
  const p = c.profile;
  if (p) fill("#cvLead", `${esc(p.role)}. ${esc(p.location)}. <a href="mailto:${esc(p.email)}">${esc(p.email)}</a>${has((p.links || {}).cv_pdf) ? ` · <a href="${esc(p.links.cv_pdf)}">Download PDF</a>` : ""}`);
  if (c.education) fill("#education", c.education.map((e) => `
    <div class="entry"><div class="entry-head"><h3>${esc(e.degree)}</h3><span class="when">${esc(e.period)}</span></div>
    <p class="where">${esc(e.school)}</p>${paras(e.detail)}</div>`).join(""));
  if (c.experience) fill("#experience", c.experience.map((e) => `
    <div class="entry"><div class="entry-head"><h3>${esc(e.role)}</h3><span class="when">${esc(e.period)}</span></div>
    <p class="where">${[e.organization, e.place].filter(has).map(esc).join(", ")}</p>
    ${(e.points || []).length ? `<ul>${e.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>`).join(""));
  if (c.projects) fill("#cvProjects", c.projects.filter((x) => x.featured).map((x) => `
    <div class="entry"><div class="entry-head"><h3>${esc(x.title)}</h3><span class="when">${esc(x.year)}</span></div>
    <p class="where">${esc(x.context)}</p><p>${esc(x.summary)}</p></div>`).join(""));
  if (c.skills) fill("#skills", c.skills.map((s) => `<div><h3>${esc(s.group)}</h3><p>${(s.items || []).map(esc).join(", ")}</p></div>`).join(""));
  if (p && has(p.languages)) fill("#languages", `<p>${esc(p.languages)}</p>`);
  if (c.certifications) fill("#certifications", c.certifications.map((x) => `
    <div class="entry"><div class="entry-head"><h3>${esc(x.name)}</h3><span class="when">${esc(x.date)}</span></div>
    <p class="where">${esc(x.organization)}${has(x.file) ? ` · <a href="${esc(x.file)}">View certificate</a>` : ""}</p></div>`).join(""));
  if (c.awards) fill("#awards", `<ul class="plain-list">${c.awards.map((a) => `<li>${esc(a.text)}</li>`).join("")}</ul>`);
  $("#printBtn")?.addEventListener("click", () => window.print());
}

/* ---------- Ising lattice in the hero ---------- */
function initLattice() {
  const canvas = $("#lattice");
  if (!canvas) return;
  const L = 96;
  canvas.width = L; canvas.height = L;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(L, L);
  const s = new Int8Array(L * L).map(() => (Math.random() < 0.5 ? 1 : -1));
  const slider = $("#temp");
  const out = $("#tempOut");
  const TC = 2 / Math.log(1 + Math.SQRT2);
  let T = Number(slider?.value || TC);
  let w4 = Math.exp(-4 / T), w8 = Math.exp(-8 / T);
  let colors;
  const readColors = () => {
    const cs = getComputedStyle(document.documentElement);
    const hex = (v) => { const h = cs.getPropertyValue(v).trim().replace("#", ""); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
    colors = { up: hex("--spin-up"), down: hex("--spin-down") };
  };
  const setT = (v) => {
    T = v; w4 = Math.exp(-4 / T); w8 = Math.exp(-8 / T);
    if (out) out.textContent = Math.abs(T - TC) < 0.006 ? `${TC.toFixed(3)} (T_c)` : T.toFixed(2);
  };
  const sweep = () => {
    for (let n = 0; n < L * L; n++) {
      const i = (Math.random() * L) | 0, j = (Math.random() * L) | 0, k = i * L + j;
      const nb = s[((i + 1) % L) * L + j] + s[((i + L - 1) % L) * L + j] + s[i * L + ((j + 1) % L)] + s[i * L + ((j + L - 1) % L)];
      const dE = 2 * s[k] * nb;
      if (dE <= 0 || Math.random() < (dE === 4 ? w4 : w8)) s[k] = -s[k];
    }
  };
  const draw = () => {
    for (let k = 0; k < L * L; k++) {
      const c = s[k] > 0 ? colors.up : colors.down;
      img.data[4 * k] = c[0]; img.data[4 * k + 1] = c[1]; img.data[4 * k + 2] = c[2]; img.data[4 * k + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  };
  readColors();
  setT(T);
  window.addEventListener("themechange", () => { readColors(); draw(); });
  slider?.addEventListener("input", () => { setT(Number(slider.value)); if (reduced) { for (let n = 0; n < 200; n++) sweep(); draw(); } });

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  for (let n = 0; n < 400; n++) sweep();      // start from an equilibrated-looking state
  draw();
  if (reduced) return;                          // static picture; slider still re-samples

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
  let last = 0;
  const loop = (t) => {
    if (visible && !document.hidden && t - last > 60) { sweep(); draw(); last = t; }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ---------- start ---------- */
initTheme();
initLattice();
loadContent().then((c) => {
  const page = document.body.dataset.page;
  if (page === "home") renderHome(c);
  if (page === "projects") renderProjects(c);
  if (page === "cv") renderCV(c);
  renderFooter(c.profile);
}).catch((err) => {
  console.error(err);
  fill("main", `<div class="wrap"><p class="load-error">The page content could not be loaded. Refresh the page to try again.</p></div>`);
});
