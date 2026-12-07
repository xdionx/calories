// Label tab glue: take/choose a photo, read it on-device, open the review form.
import { parseLabel, scoreReading } from './label.js';
import * as ocr from './ocr.js';
import { $ } from '../../core/ui.js';
import { openCustom } from '../add-food/custom-food.js';

export function releaseOcrSoon() {
  clearTimeout(ocrTimer);
  ocrTimer = setTimeout(() => ocr.release(), 60000);
}

let ocrTimer = null;

function labelStatus(msg, kind = '') {
  const el = $('#label-status');
  el.textContent = msg;
  el.className = `status ${kind}`;
}

let labelBusy = false;

let pendingBarcode = '';

async function handleLabelPhoto(file) {
  if (!file || labelBusy) return;
  labelBusy = true;
  clearTimeout(ocrTimer);
  const preview = $('#label-preview');
  const img = $('#label-img');
  if (img.dataset.url) URL.revokeObjectURL(img.dataset.url);
  img.dataset.url = URL.createObjectURL(file);
  img.src = img.dataset.url;
  preview.hidden = false;
  $('#label-bar').style.width = '3%';
  $('#label-take').disabled = $('#label-pick').disabled = true;
  labelStatus('Getting the reader ready… (the first time takes a few seconds)');
  try {
    const best = await ocr.readLabel(file, {
      score: scoreReading,
      good: 7,
      progress: (p, attempt) => {
        $('#label-bar').style.width = `${Math.max(3, Math.round(p * 100))}%`;
        labelStatus(attempt > 1 ? 'Trying the photo another way…' : 'Reading the label…');
      },
    });
    const parsed = parseLabel(best.text);
    if (parsed.count < 2) {
      labelStatus("Couldn't read a nutrition label in that photo. Try again closer to the label, flat on, with even light and no glare. Or type the numbers in.", 'error');
      return;
    }
    labelStatus(`Read ${parsed.count} values. Check them, name the food, and save.`, 'ok');
    openCustom({
      title: 'Check the label',
      values: parsed.nutrients,
      fixed: [...parsed.fixed],
      estimated: [...parsed.estimated],
      warnings: parsed.warnings,
      serving: parsed.serving.text,
      grams: parsed.serving.grams,
      perContainer: parsed.perContainer,
      note: parsed.others?.length ? `Also per serving: ${parsed.others.join(', ')}` : '',
      barcode: pendingBarcode,
    });
    pendingBarcode = '';
  } catch (e) {
    labelStatus(e.message || 'Could not read that photo.', 'error');
  } finally {
    labelBusy = false;
    $('#label-take').disabled = $('#label-pick').disabled = false;
    releaseOcrSoon();
  }
}

export function setPendingBarcode(code) {
  pendingBarcode = code;
}

export function bindLabel() {
  $('#label-take').onclick = () => $('#label-camera').click();
  $('#label-pick').onclick = () => $('#label-file').click();
  $('#label-manual').onclick = () => openCustom({ title: 'Type in a label' });
  for (const id of ['#label-camera', '#label-file']) {
    $(id).onchange = (e) => {
      const f = e.target.files[0];
      e.target.value = '';
      handleLabelPhoto(f);
    };
  }
}
