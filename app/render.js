// Rendering: deal cards, the detail view and the result line. No data is fetched
// here — everything comes from deals.js, so the page works fully offline.

import { VERDICT_LABELS, discountPct, formatChecked, formatUsd, savingUsd } from "./deals.js";

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function cardHtml(deal) {
  const pct = discountPct(deal);
  return `
<article class="card" data-deal="${escapeHtml(deal.id)}" tabindex="0" role="link" aria-label="${escapeHtml(deal.title)}">
  <div class="card-top">
    <span class="store-badge">${escapeHtml(deal.store)}</span>
    <span class="cat">${escapeHtml(deal.category)}</span>
  </div>
  <h3>${escapeHtml(deal.title)}</h3>
  <div class="price-row">
    <span class="sale">${formatUsd(deal.price)}</span>
    <span class="was">${formatUsd(deal.was)}</span>
    <span class="off">−${pct}%</span>
  </div>
  <span class="verdict ${escapeHtml(deal.verdict)}">${VERDICT_LABELS[deal.verdict]}</span>
  <p class="verdict-note">${escapeHtml(deal.note)}</p>
  <p class="card-meta">Checked ${formatChecked(deal.checked)} · ${escapeHtml(deal.source)}</p>
  <a class="store-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} →</a>
</article>`;
}

export function gridHtml(deals) {
  if (deals.length === 0) {
    return `<div class="empty"><strong>No deals match those filters.</strong><br>Try a different search, category or discount level.</div>`;
  }
  return deals.map(cardHtml).join("");
}

export function detailHtml(deal) {
  const pct = discountPct(deal);
  return `
<div class="detail-card">
  <a class="back" href="#/">&larr; Back to all deals</a>
  <h2>${escapeHtml(deal.title)}</h2>
  <div class="price-row">
    <span class="sale">${formatUsd(deal.price)}</span>
    <span class="was">${formatUsd(deal.was)}</span>
    <span class="off">−${pct}% · save ${formatUsd(savingUsd(deal))}</span>
  </div>
  <span class="verdict ${escapeHtml(deal.verdict)}">${VERDICT_LABELS[deal.verdict]}</span>
  <dl>
    <dt>Store</dt><dd>${escapeHtml(deal.store)}</dd>
    <dt>Category</dt><dd>${escapeHtml(deal.category)}</dd>
    <dt>Sale price</dt><dd>${formatUsd(deal.price)}</dd>
    <dt>Usual price</dt><dd>${formatUsd(deal.was)}</dd>
    <dt>Discount</dt><dd>${pct}% off — you save ${formatUsd(savingUsd(deal))}</dd>
    <dt>Checked</dt><dd>${formatChecked(deal.checked)}</dd>
    <dt>Price source</dt><dd>${escapeHtml(deal.source)}</dd>
    <dt>Why this verdict</dt><dd>${escapeHtml(deal.note)}</dd>
  </dl>
  <a class="store-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} →</a>
</div>`;
}

export function resultLineHtml(shown, total, state) {
  if (shown === total) return `<strong>${total} deals</strong> — every price checked 27 Nov 2026.`;
  const bits = [];
  if (state.query) bits.push(`matching “${escapeHtml(state.query)}”`);
  if (state.category) bits.push(`in ${escapeHtml(state.category)}`);
  if (state.store) bits.push(`at ${escapeHtml(state.store)}`);
  if (state.minDiscount) bits.push(`${state.minDiscount}% off or more`);
  return `<strong>${shown} of ${total} deals</strong>${bits.length ? " " + bits.join(", ") : ""}.`;
}
