// Boot: wires the controls, the category chips, the grid and the hash routes.
// Routes: "#/" is the list; "#/deal/<id>" is one deal's detail page.
// A "?cat=<Category>" query also pre-selects a category (used for screenshots).

import { deals } from "./deals.js";
import { applyFilters, applySort, listCategories, listStores, summaryStats } from "./filters.js";
import { detailHtml, gridHtml, resultLineHtml } from "./render.js";

const grid = document.getElementById("dealGrid");
const detail = document.getElementById("dealDetail");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const storeSelect = document.getElementById("storeSelect");
const discountSelect = document.getElementById("discountSelect");
const sortSelect = document.getElementById("sortSelect");
const chipsBox = document.getElementById("categoryChips");
const resultLine = document.getElementById("resultLine");

const state = {
  query: "",
  category: "",
  store: "",
  minDiscount: 0,
  sort: "discount",
};

function fillOptions(select, values) {
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }
}

function buildChips(categories) {
  const all = document.createElement("button");
  all.type = "button";
  all.className = "chip";
  all.textContent = "All";
  all.setAttribute("aria-pressed", state.category === "" ? "true" : "false");
  all.addEventListener("click", () => {
    state.category = "";
    categorySelect.value = "";
    renderList();
    syncChips();
  });
  chipsBox.appendChild(all);
  for (const category of categories) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = category;
    chip.setAttribute("aria-pressed", state.category === category ? "true" : "false");
    chip.addEventListener("click", () => {
      state.category = category;
      categorySelect.value = category;
      renderList();
      syncChips();
    });
    chipsBox.appendChild(chip);
  }
}

function syncChips() {
  for (const chip of chipsBox.querySelectorAll(".chip")) {
    const active = chip.textContent === "All" ? state.category === "" : chip.textContent === state.category;
    chip.setAttribute("aria-pressed", active ? "true" : "false");
  }
}

function renderList() {
  const filtered = applyFilters(deals, state);
  const sorted = applySort(filtered, state.sort);
  grid.innerHTML = gridHtml(sorted);
  resultLine.innerHTML = resultLineHtml(sorted.length, deals.length, state);
  detail.hidden = true;
  grid.hidden = false;
}

function renderRoute() {
  const hash = location.hash || "#/";
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    const deal = deals.find((d) => d.id === match[1]);
    if (deal) {
      detail.innerHTML = detailHtml(deal);
      detail.hidden = false;
      grid.hidden = true;
      window.scrollTo(0, 0);
      return;
    }
  }
  renderList();
}

grid.addEventListener("click", (event) => {
  const card = event.target.closest(".card");
  if (!card) return;
  if (event.target.closest("a")) return;
  location.hash = `#/deal/${card.dataset.deal}`;
});

grid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  const card = event.target.closest(".card");
  if (card) location.hash = `#/deal/${card.dataset.deal}`;
});

searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  renderList();
});

categorySelect.addEventListener("change", () => {
  state.category = categorySelect.value;
  renderList();
  syncChips();
});

storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  renderList();
});

discountSelect.addEventListener("change", () => {
  state.minDiscount = Number(discountSelect.value);
  renderList();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  renderList();
});

window.addEventListener("hashchange", renderRoute);

const stats = summaryStats(deals);
document.getElementById("statCount").textContent = stats.total;
document.getElementById("statAvg").textContent = stats.avg + "%";
document.getElementById("statBest").textContent = "−" + stats.best + "%";
document.getElementById("statNewLow").textContent = stats.newLows;

const categories = listCategories(deals);
fillOptions(categorySelect, categories);
fillOptions(storeSelect, listStores(deals));
buildChips(categories);

const params = new URLSearchParams(location.search);
const preset = params.get("cat");
if (preset && categories.includes(preset)) {
  state.category = preset;
  categorySelect.value = preset;
}
syncChips();

renderRoute();
