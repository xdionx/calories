// "Keep an eye on" card on Today.
import { formatAmount } from '../../core/nutrients.js';
import { $, esc, round } from '../../core/ui.js';
import { dayRows } from './watch.js';

// Limits to stay under: red when over, amber when close, so the numbers that matter for
// eating healthier are the first thing seen after the calorie ring.
export function renderWatch(totals, any) {
  const card = $('#watch-card');
  const rows = any ? dayRows(totals) : [];
  card.hidden = !rows.length;
  if (!rows.length) return;
  const bad = rows.filter((r) => r.status !== 'ok');
  const worst = rows.some((r) => r.status === 'over') ? 'over' : bad.length ? 'warn' : 'ok';
  const say = bad.length
    ? bad.map((r) => `${r.label.toLowerCase()} is at ${round(r.pct)}% of the daily limit`).join(', ')
    : 'All four are well under the daily limit so far.';
  card.className = `card watch ${worst}`;
  card.innerHTML = `
    <div class="card-head"><h2>Keep an eye on</h2><span class="muted small">stay under</span></div>
    <p class="watch-msg ${worst}">${esc(bad.length ? say.charAt(0).toUpperCase() + say.slice(1) + '.' : say)}</p>
    ${rows.map((r) => `
      <div class="watch-row ${r.status}">
        <div class="lbl"><span>${esc(r.label)}</span><b>${formatAmount(r.value, r.unit)} / ${r.limit.toLocaleString()} ${r.unit}</b></div>
        <div class="bar"><i style="width:${Math.min(r.pct, 100)}%"></i></div>
      </div>`).join('')}`;
}
