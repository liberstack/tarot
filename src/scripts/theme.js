// theme.js — alternância de tema (dark ⇄ light)
// Carregar no <head> (sem type="module") para aplicar o tema antes da página pintar.

const STORAGE_KEY = "tarot_theme";
const DEFAULT_THEME = "dark";
const root = document.documentElement;

function getSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* localStorage indisponível: ignora */
  }
}

function updateButton(theme) {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  const toLight = theme === "dark";
  btn.setAttribute("aria-pressed", String(theme === "light"));
  btn.setAttribute(
    "aria-label",
    toLight ? "Ativar tema claro" : "Ativar tema escuro",
  );
  btn.title = toLight ? "Tema claro" : "Tema escuro";
}

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  updateButton(theme);
}

function toggleTheme() {
  const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";

  root.classList.add("theme-transition");
  applyTheme(next);
  saveTheme(next);
  setTimeout(() => root.classList.remove("theme-transition"), 450);
}

// aplica já (evita flash do tema errado)
applyTheme(getSavedTheme());

// liga o botão quando o DOM estiver pronto
document.addEventListener("DOMContentLoaded", () => {
  updateButton(root.getAttribute("data-theme"));
  document
    .getElementById("theme-toggle")
    ?.addEventListener("click", toggleTheme);
});
