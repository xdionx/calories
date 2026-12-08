// Scan tab glue: start/stop the camera, look the barcode up, open the food or offer the label photo.
import { startScanner } from './scanner.js';
import { lookupBarcode } from '../add-food/providers/index.js';
import * as store from '../../core/store.js';
import { $, esc, ui, toast, hooks } from '../../core/ui.js';
import { openFood } from '../add-food/food-dialog.js';
import { setPendingBarcode } from '../label-photo/label-ui.js';

export async function startScanning() {
  const status = $('#scan-status');
  status.className = 'status';
  status.textContent = '';
  $('#scan-idle').hidden = true;
  try {
    ui.stopScan = await startScanner($('#scan-video'), handleBarcode);
    status.textContent = 'Scanning… fit the barcode in the box, any direction.';
  } catch (e) {
    $('#scan-idle').hidden = false;
    status.className = 'status error';
    status.textContent = e.message;
  }
}

export function stopScanning() {
  if (ui.stopScan) {
    ui.stopScan();
    ui.stopScan = null;
  }
  const idle = $('#scan-idle');
  if (idle) idle.hidden = false;
}

export async function handleBarcode(code) {
  ui.stopScan = null;
  $('#scan-idle').hidden = false;
  code = String(code).replace(/\D/g, '');
  const status = $('#scan-status');
  status.className = 'status';
  status.textContent = `Found barcode ${code}. Looking it up…`;
  const mine = store.getState().myFoods.find((f) => f.barcode === code);
  const food = mine || (await lookupBarcode(code, { apiKey: store.getState().settings.usdaApiKey }));
  if (food) {
    status.textContent = `Barcode ${code}: ${food.name}`;
    openFood(food);
  } else {
    status.className = 'status error';
    status.innerHTML = `No nutrition data found for barcode ${esc(code)}. That happens with newer or supplement products. <button type="button" class="btn small" id="scan-to-label">Photograph the label instead</button>`;
    $('#scan-to-label').onclick = () => {
      setPendingBarcode(code);
      ui.addTab = 'label';
      hooks.renderAddTab();
    };
  }
}

export function bindScanner() {
  $('#scan-start').onclick = startScanning;
  $('#barcode-form').onsubmit = (e) => {
    e.preventDefault();
    const code = $('#barcode-input').value.replace(/\D/g, '');
    if (code.length < 6) return toast('Enter the full barcode number.');
    stopScanning();
    handleBarcode(code);
  };

}
