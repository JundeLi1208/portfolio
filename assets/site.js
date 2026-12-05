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
