// Filtering and sorting for the deal list. Pure functions over the deals array,
// so the grid, the counts and the detail view all agree on what "filtered" means.

import { discountPct, savingUsd } from "./deals.js";

export function listCategories(deals) {
  const seen = [];
  for (const deal of deals) {
    if (!seen.includes(deal.category)) seen.push(deal.category);
  }
  return seen.sort();
}

export function listStores(deals) {
  const seen = [];
  for (const deal of deals) {
    if (!seen.includes(deal.store)) seen.push(deal.store);
  }
  return seen.sort();
}

export function applyFilters(deals, state) {
  const query = (state.query || "").trim().toLowerCase();
  return deals.filter((deal) => {
    if (state.category && deal.category !== state.category) return false;
    if (state.store && deal.store !== state.store) return false;
    if (state.minDiscount && discountPct(deal) < state.minDiscount) return false;
    if (query) {
      const haystack = [deal.title, deal.store, deal.category, deal.verdict].join(" ").toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export function applySort(deals, sortKey) {
  const sorted = [...deals];
  switch (sortKey) {
    case "saving":
      sorted.sort((a, b) => savingUsd(b) - savingUsd(a));
      break;
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "name":
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "discount":
    default:
      sorted.sort((a, b) => discountPct(b) - discountPct(a));
      break;
  }
  return sorted;
}

export function summaryStats(deals) {
  const total = deals.length;
  const avg = total ? Math.round(deals.reduce((sum, d) => sum + discountPct(d), 0) / total) : 0;
  const best = total ? Math.max(...deals.map((d) => discountPct(d))) : 0;
  const newLows = deals.filter((d) => d.verdict === "new-low").length;
  return { total, avg, best, newLows };
}
