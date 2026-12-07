// The calendar dialog behind the date pill: a month grid that follows what you type.
import * as store from '../../core/store.js';
import { $, ui } from '../../core/ui.js';
import { setDate } from './today.js';

export function bindDateDialog() {
  // Date dialog: a month calendar that follows what you type, so picking and typing are one step.
  const cal = { y: 0, m: 0, sel: null };
  const keyOf = (y, m, d) => store.todayKey(new Date(y, m, d));
  const thisYear = () => new Date().getFullYear();
  // MM/DD alone means this year; a full MM/DD/YYYY overrides it.
  const parseTyped = (txt) => {
    const t = txt.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?$/);
    if (!t) return null;
    const [mo, da, yr] = [+t[1], +t[2], t[3] ? +t[3] : thisYear()];
    const dt = new Date(yr, mo - 1, da);
    return yr >= 2000 && dt.getMonth() === mo - 1 && dt.getDate() === da ? dt : null;
  };
  function drawCal() {
    const first = new Date(cal.y, cal.m, 1);
    $('#dd-month').textContent = first.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
    const days = new Date(cal.y, cal.m + 1, 0).getDate();
    const today = store.todayKey();
    let html = ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d) => `<span class="cal-dow">${d}</span>`).join('') + '<span></span>'.repeat(first.getDay());
    for (let d = 1; d <= days; d++) {
      const k = keyOf(cal.y, cal.m, d);
      html += `<button type="button" class="cal-day${k === cal.sel ? ' sel' : ''}${k === today ? ' today' : ''}" data-day="${k}">${d}</button>`;
    }
    $('#dd-grid').innerHTML = html;
  }
  function showMonth(key) {
    const [y, m] = key.split('-').map(Number);
    cal.y = y;
    cal.m = m - 1;
    cal.sel = key;
    drawCal();
  }
  $('#date-pick').onclick = () => {
    $('#dd-text').value = '';
    drawGhost();
    $('#dd-error').hidden = true;
    showMonth(ui.date);
    $('#date-dialog').showModal();
    $('#dd-text').focus();
  };
  $('#dd-close').onclick = () => $('#date-dialog').close();
  $('#dd-today').onclick = () => {
    setDate(store.todayKey());
    $('#date-dialog').close();
  };
  const shiftMonth = (n) => {
    const d = new Date(cal.y, cal.m + n, 1);
    cal.y = d.getFullYear();
    cal.m = d.getMonth();
    drawCal();
  };
  $('#dd-prev').onclick = () => shiftMonth(-1);
  $('#dd-next').onclick = () => shiftMonth(1);
  $('#dd-grid').addEventListener('click', (e) => {
    const b = e.target.closest('[data-day]');
    if (!b) return;
    setDate(b.dataset.day);
    $('#date-dialog').close();
  });
  // Typing: digits only, slashes added as you go (0412 becomes 04/12, then /2026).
  $('#dd-text').addEventListener('input', (e) => {
    const d = e.target.value.replace(/\D/g, '').slice(0, 8);
    e.target.value = d.length > 4 ? `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}` : d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
    $('#dd-error').hidden = true;
    drawGhost();
    // Show the month being typed as soon as month and a full year are in.
    const dt = parseTyped(e.target.value);
    if (dt) return showMonth(store.todayKey(dt));
    if (d.length >= 6) {
      const mo = +d.slice(0, 2), yr = +d.slice(4);
      if (mo >= 1 && mo <= 12 && yr >= 2000) {
        cal.y = yr;
        cal.m = mo - 1;
        cal.sel = null;
        drawCal();
      }
    }
  });
  // Faded "/2026" after MM/DD, so the default year is visible but needs no typing.
  function drawGhost() {
    const v = $('#dd-text').value;
    $('#dd-ghost').innerHTML = /^\d{2}\/\d{2}$/.test(v) ? `<i>${v}</i>/${thisYear()}` : '';
  }
  const goTyped = () => {
    const err = $('#dd-error');
    const dt = parseTyped($('#dd-text').value);
    if (!dt) {
      err.textContent = /^\d{1,2}\/\d{1,2}(\/\d{4})?$/.test($('#dd-text').value) ? "That isn't a real date." : 'Type the date as MM/DD or MM/DD/YYYY.';
      err.hidden = false;
      return;
    }
    setDate(store.todayKey(dt));
    $('#date-dialog').close();
  };
  $('#dd-go').onclick = goTyped;
  $('#dd-text').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault(); // otherwise Enter lands on the calendar button the dialog hands focus back to
    goTyped();
  });

}
