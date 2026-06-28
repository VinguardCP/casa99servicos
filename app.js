const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const mobileMenu = document.querySelector("[data-mobile-menu]");
const mobileLinks = document.querySelectorAll("[data-mobile-link]");
const navLinks = document.querySelectorAll("[data-nav-link]");
const sections = document.querySelectorAll("[data-spa-section]");
const renderItems = document.querySelectorAll("[data-render]");
const form = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");
const phone = "5519993262929";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

mobileMenu.inert = true;

function setMenu(open) {
  mobileMenu.classList.toggle("is-open", open);
  mobileMenu.setAttribute("aria-hidden", String(!open));
  mobileMenu.inert = !open;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  menuButton.innerHTML = `<i class="ph ${open ? "ph-x" : "ph-list"}" aria-hidden="true"></i>`;
}

function setActiveSection(id) {
  navLinks.forEach((link) => {
    const active = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("is-active", active);
    if (active) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function mountStaggeredChildren(section) {
  const children = section.querySelectorAll("[data-render]");
  children.forEach((child, index) => {
    if (!child.style.getPropertyValue("--delay")) {
      child.style.setProperty("--delay", `${Math.min(index * 70, 280)}ms`);
    }
    child.classList.add("is-mounted");
  });
}

if (reduceMotion) {
  sections.forEach((section) => section.classList.add("is-mounted"));
  renderItems.forEach((item) => item.classList.add("is-mounted"));
} else {
  const mountObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-mounted");
        mountStaggeredChildren(entry.target);
        mountObserver.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
  );

  sections.forEach((section) => mountObserver.observe(section));
}

const activeObserver = new IntersectionObserver(
  () => {
    const headerHeight = header.getBoundingClientRect().height;
    const anchorLine = headerHeight + Math.min(window.innerHeight * 0.22, 220);
    const candidates = [...sections].filter((section) => {
      const rect = section.getBoundingClientRect();
      return rect.top <= anchorLine && rect.bottom > anchorLine;
    });
    const current = candidates[candidates.length - 1] || sections[0];
    const id = current.id === "inicio" ? "home" : current.id;
    setActiveSection(id);
  },
  { rootMargin: "0px", threshold: [0, 0.12, 0.35, 0.6] }
);

sections.forEach((section) => activeObserver.observe(section));

menuButton.addEventListener("click", () => {
  setMenu(!mobileMenu.classList.contains("is-open"));
});

mobileLinks.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const target = targetId === "#home" ? document.querySelector(".hero-section") : document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    const headerHeight = header.getBoundingClientRect().height;
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight + 1;
    window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
    history.replaceState(null, "", targetId);
    setActiveSection(targetId.replace("#", ""));
  });
});

function setFieldState(fieldName, invalid) {
  const field = form.elements[fieldName];
  const wrapper = field.closest(".field");
  wrapper.classList.toggle("is-invalid", invalid);
  field.setAttribute("aria-invalid", String(invalid));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";

  const fields = ["name", "city", "service", "message"];
  let valid = true;
  let firstInvalid = null;

  fields.forEach((fieldName) => {
    const invalid = !String(form.elements[fieldName].value).trim();
    setFieldState(fieldName, invalid);
    if (invalid && !firstInvalid) firstInvalid = form.elements[fieldName];
    if (invalid) valid = false;
  });

  if (!valid) {
    formStatus.textContent = "Preencha os campos para montar a mensagem.";
    firstInvalid.focus({ preventScroll: true });
    firstInvalid.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    return;
  }

  const text = [
    "Olá, vim pelo site da Casa99.",
    `Nome: ${form.elements.name.value.trim()}`,
    `Cidade: ${form.elements.city.value.trim()}`,
    `Serviço: ${form.elements.service.value.trim()}`,
    `Problema: ${form.elements.message.value.trim()}`
  ].join("\n");

  formStatus.textContent = "Abrindo o WhatsApp com sua mensagem.";
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});
