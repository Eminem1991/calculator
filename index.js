const display = document.getElementById('display');

let ekrandaYazi = '0';
let birinciEded = null;
let operator = null;
let baslaSonraYeni = false;

function updateDisplay() {
  display.value = ekrandaYazi;
}

function clearAll() {
  ekrandaYazi = '0';
  birinciEded = null;
  operator = null;
  baslaSonraYeni = false;
  updateDisplay();
}

function inputDigit(digit) {
  if (baslaSonraYeni) {
    ekrandaYazi = digit === '.' ? '0.' : digit;
    baslaSonraYeni = false;
    updateDisplay();
    return;
  }
  if (digit === '.') {
    if (!ekrandaYazi.includes('.')) ekrandaYazi += '.';
  } else {
    ekrandaYazi = ekrandaYazi === '0' ? digit : ekrandaYazi + digit;
  }
  updateDisplay();
}

function delOne() {
  //   if (baslaSonraYeni) return;

  if (ekrandaYazi.length <= 1) {
    ekrandaYazi = '0';
  } else {
    ekrandaYazi = ekrandaYazi.slice(0, -1);
  }
  updateDisplay();
}

function compute(a, op, b) {
  if (op === '+') return a + b;
  if (op === '-') return a - b;
  if (op === '*') return a * b;
  if (op === '/') return b === 0 ? NaN : a / b;
  if (op === '%') return a % b;
  return b;
}

function formatNumber(n) {
  if (!Number.isFinite(n)) return 'Error';

  const str = String(n);
  if (str.includes('.') && str.length > 14) {
    return String(Number(n.toFixed(10)));
  }
  return str;
}

function setOperator(op) {
  const curNum = Number(ekrandaYazi);

  if (birinciEded === null) {
    birinciEded = curNum;
  } else if (operator && !baslaSonraYeni) {
    const res = compute(birinciEded, operator, curNum);
    birinciEded = res;
    ekrandaYazi = formatNumber(res);
    updateDisplay();
  }

  operator = op;
  baslaSonraYeni = true;
}

function equals() {
  if (operator === null || birinciEded === null) return;

  const result = compute(birinciEded, operator, Number(ekrandaYazi));
  ekrandaYazi = formatNumber(result);

  birinciEded = Number.isFinite(result) ? result : null;
  operator = null;
  baslaSonraYeni = true;

  updateDisplay();
}

document.querySelector('.grid').addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  const value = btn.dataset.value;
  const action = btn.dataset.action;

  if (action === 'clear') return clearAll();
  if (action === 'del') return delOne();

  if (value === 'equals') return equals();

  if (value) {
    if ('+-*/%'.includes(value)) setOperator(value);
    else inputDigit(value);
    return;
  }
});

window.addEventListener('keydown', (e) => {
  const k = e.key;

  if (k >= '0' && k <= '9') inputDigit(k);
  else if (k === '.') inputDigit('.');
  else if (['+', '-', '*', '/', '%'].includes(k)) setOperator(k);
  else if (k === 'Enter' || k === '=') {
    e.preventDefault();
    equals();
  } else if (k === 'Backspace') delOne();
  else if (k === 'Escape') clearAll();
});

updateDisplay();
