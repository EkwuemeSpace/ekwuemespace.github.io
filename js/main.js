/* =========================================================
   Innocent Ekwueme — Portfolio scripts
   ========================================================= */

/* ---------------------------------------------------------
   1) YOUR PROJECTS
   Add a project by copying the example object below into the
   PROJECTS list and filling it in. Leave the list empty [] to
   show the "currently developing projects" message.

   {
     name: "Document Q&A Assistant",
     description: "One or two sentences on what it does.",
     problem: "The problem it solves, in one sentence.",
     tech: ["Python", "LangChain", "FastAPI"],
     image: "assets/img/projects/doc-qa.png",   // optional
     github: "https://github.com/EkwuemeSpace/your-repo",
     demo: ""                                   // optional live link
   }
   --------------------------------------------------------- */
const PROJECTS = [];

/* ---------------------------------------------------------
   2) CONTACT FORM
   Free option: create a form at https://formspree.io, copy the
   ID from its endpoint (https://formspree.io/f/XXXXXXX) and
   paste only the XXXXXXX part below.
   Left empty, the form opens the visitor's email app with the
   message already written, so it always works.
   --------------------------------------------------------- */
const FORMSPREE_ID = "";
const CONTACT_EMAIL = "innocentekwueme79@gmail.com";

/* ========================================================= */

document.documentElement.classList.remove("no-js");

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- Header shadow on scroll ----------
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// ---------- Mobile menu ----------
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("nav-menu");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menu.classList.toggle("open", open);
}
toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
window.addEventListener("resize", () => { if (window.innerWidth > 900) setMenu(false); });

// ---------- Active nav link ----------
const links = [...document.querySelectorAll(".nav-link")];
const sections = links.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((l) => {
          const match = l.getAttribute("href") === "#" + entry.target.id;
          l.classList.toggle("active", match);
          if (match) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current");
        });
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => navObserver.observe(s));
}

// ---------- Projects ----------
const grid = document.getElementById("projects-grid");
const empty = document.getElementById("projects-empty");

const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

if (PROJECTS.length === 0) {
  empty.hidden = false;
} else {
  grid.innerHTML = PROJECTS.map((p) => `
    <article class="project-card reveal">
      ${p.image ? `<div class="project-media"><img src="${esc(p.image)}" alt="Screenshot of ${esc(p.name)}" loading="lazy"></div>` : ""}
      <div class="project-body">
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.description)}</p>
        ${p.problem ? `<p class="project-problem"><b>Problem:</b> ${esc(p.problem)}</p>` : ""}
        ${p.tech && p.tech.length ? `<ul class="tags">${p.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        <div class="project-links">
          ${p.github ? `<a class="btn btn-ghost btn-sm" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}
          ${p.demo ? `<a class="btn btn-primary btn-sm" href="${esc(p.demo)}" target="_blank" rel="noopener">Live demo</a>` : ""}
        </div>
      </div>
    </article>`).join("");
}

// ---------- Entrance animations ----------
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// ---------- Contact form ----------
const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const rules = {
  name: (v) => v.trim().length >= 2 || "Please enter your name.",
  email: (v) => emailRe.test(v.trim()) || "Please enter a valid email address.",
  subject: (v) => v.trim().length >= 3 || "Please add a short subject.",
  message: (v) => v.trim().length >= 10 || "Your message should be at least 10 characters.",
};

function validateField(input) {
  const result = rules[input.name] ? rules[input.name](input.value) : true;
  const field = input.closest(".field");
  const msg = result === true ? "" : result;
  field.classList.toggle("invalid", !!msg);
  field.querySelector(".error").textContent = msg;
  input.setAttribute("aria-invalid", msg ? "true" : "false");
  return !msg;
}

form.querySelectorAll("input:not(.hp), textarea").forEach((input) => {
  input.addEventListener("blur", () => validateField(input));
  input.addEventListener("input", () => { if (input.closest(".field").classList.contains("invalid")) validateField(input); });
});

function setStatus(text, type) {
  statusEl.textContent = text;
  statusEl.className = "form-status " + (type || "");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const inputs = [...form.querySelectorAll("input:not(.hp), textarea")];
  const valid = inputs.map(validateField).every(Boolean);
  if (!valid) {
    setStatus("Please fix the highlighted fields.", "err");
    inputs.find((i) => i.getAttribute("aria-invalid") === "true")?.focus();
    return;
  }
  if (form._gotcha.value) return; // bot

  const data = Object.fromEntries(new FormData(form));
  const button = form.querySelector('button[type="submit"]');

  // No form service set up: open the visitor's email app instead.
  if (!FORMSPREE_ID) {
    const body = `${data.message}\n\n— ${data.name} (${data.email})`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app should open with the message ready to send.", "ok");
    return;
  }

  button.disabled = true;
  button.textContent = "Sending…";
  setStatus("", "");
  try {
    const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
    });
    if (!res.ok) throw new Error("Request failed");
    form.reset();
    setStatus("Thanks — your message has been sent. I'll get back to you soon.", "ok");
  } catch {
    setStatus(`Sorry, something went wrong. Please email me directly at ${CONTACT_EMAIL}.`, "err");
  } finally {
    button.disabled = false;
    button.textContent = "Send Message";
  }
});
