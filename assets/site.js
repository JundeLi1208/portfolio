const root = document.documentElement;
const theme = document.querySelector("#theme");
const colorPreference = matchMedia("(prefers-color-scheme: dark)");

try {
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.dataset.theme = savedTheme;
  }
} catch {
  // The theme can still be changed when storage is unavailable.
}

function updateThemeButton() {
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : colorPreference.matches;
  theme.setAttribute("aria-pressed", String(dark));
}

theme.addEventListener("click", () => {
  const next = theme.getAttribute("aria-pressed") === "true" ? "light" : "dark";
  root.dataset.theme = next;
  updateThemeButton();
  try {
    localStorage.setItem("portfolio-theme", next);
  } catch {
    // Keep the choice for the current page.
  }
});
colorPreference.addEventListener("change", updateThemeButton);
updateThemeButton();
theme.hidden = false;

const navigation = document.querySelector("#navigation");
const menu = document.querySelector("#menu");
const mobile = matchMedia("(max-width: 620px)");

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  navigation.hidden = mobile.matches && !open;
}

function updateMenu() {
  if (mobile.matches) menu.hidden = false;
  if (mobile.matches && navigation.contains(document.activeElement)) {
    menu.focus();
  } else if (!mobile.matches && document.activeElement === menu) {
    navigation.hidden = false;
    navigation.querySelector("a").focus();
  }
  menu.hidden = !mobile.matches;
  setMenu(false);
}

menu.addEventListener("click", () => {
  setMenu(menu.getAttribute("aria-expanded") !== "true");
});
navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!mobile.matches || !link) return;
  setMenu(false);
  const target = link.getAttribute("href");
  if (target.startsWith("#")) {
    const section = document.getElementById(target.slice(1));
    section.setAttribute("tabindex", "-1");
    section.focus({ preventScroll: true });
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
mobile.addEventListener("change", updateMenu);
updateMenu();

const filters = document.querySelector("#filters");
if (filters) {
  const buttons = [...filters.querySelectorAll("button")];
  const cards = [...document.querySelectorAll("[data-category]")];
  const status = document.querySelector("#filter-status");

  filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    const category = button.dataset.filter;
    for (const filter of buttons) {
      filter.setAttribute("aria-pressed", String(filter === button));
    }
    for (const card of cards) {
      card.hidden = category !== "all" && card.dataset.category !== category;
    }
    const count = cards.filter((card) => !card.hidden).length;
    status.textContent = `${count} work items shown.`;
  });
  filters.hidden = false;
}

const lightbox = document.querySelector(".lightbox");
if (lightbox && typeof lightbox.showModal === "function") {
  const photos = [...document.querySelectorAll(".photo-card a")];
  const image = lightbox.querySelector(".lightbox-image");
  const title = lightbox.querySelector("#lightbox-title");
  const caption = lightbox.querySelector("#lightbox-caption");
  const position = lightbox.querySelector("#lightbox-position");
  let current = 0;
  let opener;

  function showPhoto(index) {
    current = (index + photos.length) % photos.length;
    const link = photos[current];
    const figure = link.closest("figure");
    const photoTitle = figure.querySelector("h3").textContent;
    image.alt = link.querySelector("img").alt;
    image.src = link.href;
    title.textContent = photoTitle;
    caption.textContent = figure.querySelector("p").textContent;
    position.textContent = `${current + 1} of ${photos.length} · ${photoTitle}`;
  }

  for (const [index, link] of photos.entries()) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      showPhoto(index);
      lightbox.showModal();
    });
  }
  for (const button of lightbox.querySelectorAll("[data-photo-step]")) {
    button.addEventListener("click", () => showPhoto(current + Number(button.dataset.photoStep)));
  }
  lightbox.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    showPhoto(current + (event.key === "ArrowRight" ? 1 : -1));
  });
  lightbox.addEventListener("close", () => opener.focus());
}

const workContents = document.querySelector("#work-contents");
if (workContents) {
  const articleLinks = [...workContents.querySelectorAll("a")];
  const articles = articleLinks.map(link => document.querySelector(link.hash));
  let scheduled = false;

  function updateCurrentArticle() {
    scheduled = false;
    let current = 0;
    const readingLine = Math.min(window.innerHeight * 0.25, 160);
    for (const [index, article] of articles.entries()) {
      if (article.getBoundingClientRect().top <= readingLine) current = index;
    }
    for (const [index, link] of articleLinks.entries()) {
      if (index === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }

  function scheduleArticleUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateCurrentArticle);
  }

  window.addEventListener("scroll", scheduleArticleUpdate, { passive: true });
  window.addEventListener("resize", scheduleArticleUpdate);
  window.addEventListener("hashchange", scheduleArticleUpdate);
  window.addEventListener("load", scheduleArticleUpdate);
  scheduleArticleUpdate();
}
