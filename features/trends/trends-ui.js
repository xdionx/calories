// Trends tab glue: range picker, tap-a-day, tooltips, redraw on resize.
import { $, $$, ui, hooks } from '../../core/ui.js';
import * as trends from './trends.js';

export function renderTrends() {
  $$('#trend-range button').forEach((b) => b.classList.toggle('active', +b.dataset.days === ui.trendDays));
  trends.render($('#view-trends'), { end: ui.date, days: ui.trendDays });
}

/* Settings is split into categories: a list first, then one category at a
   time. Tapping the Settings tab again goes back to the list. */

export function bindTrends() {
  $('#trend-range').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-days]');
    if (!b) return;
    ui.trendDays = +b.dataset.days;
    try { localStorage.setItem('ct.trendDays', String(ui.trendDays)); } catch {}
    renderTrends();
  });
  try {
    const savedDays = +localStorage.getItem('ct.trendDays');
    if ([7, 30, 90].includes(savedDays)) ui.trendDays = savedDays;
  } catch {}
  trends.bindTooltips($('#view-trends'));
  let lastPointer = 'mouse';
  $('#view-trends').addEventListener('pointerdown', (e) => (lastPointer = e.pointerType));
  $('#view-trends').addEventListener('click', (e) => {
    const t = e.target.closest('[data-day]');
    // On touch screens the first tap shows the tooltip; a second tap opens the day.
    if (!t || (lastPointer !== 'mouse' && !t.classList.contains('was-hot'))) {
      $$('#view-trends .was-hot').forEach((x) => x.classList.remove('was-hot'));
      t?.classList.add('was-hot');
      return;
    }
    hooks.setDate(t.dataset.day);
    hooks.showView('today');
  });
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => ui.view === 'trends' && renderTrends(), 200);
  });

}
