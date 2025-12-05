const display = document.getElementById('display');
const keys = document.querySelector('.keys');
const historyList = document.getElementById('history');
const clearHistoryBtn = document.getElementById('clearHistory');

function addHistory(exp, res) {
  const li = document.createElement('li');
  li.textContent = exp + ' = ' + res;
  historyList.prepend(li);
}

function calcResult() {
  if (display.value === '') return;
  try {
    const exp = display.value;
    const result = String(eval(display.value));
    display.value = result;
    addHistory(exp, result);
  } catch {
    display.value = 'Erro';
    setTimeout(() => display.value = '', 800);
  }
}

keys.addEventListener('click', e => {
  const t = e.target;
  const val = t.getAttribute('data-value');
  const action = t.getAttribute('data-action');
  if (!t.matches('button')) return;

  if (val) {
    if (val === '.' && display.value.endsWith('.')) return;
    display.value += val;
    return;
  }

  if (action === 'clear') {
    display.value = '';
    return;
  }

  if (action === 'back') {
    display.value = display.value.slice(0, -1);
    return;
  }

  if (action === 'percent') {
    if (display.value === '') return;
    display.value = String(eval(display.value) / 100);
    return;
  }

  if (action === 'equals') {
    calcResult();
  }
});

document.addEventListener('keydown', e => {
  if (!isNaN(e.key)) display.value += e.key;
  if (['+', '-', '*', '/','.'].includes(e.key)) display.value += e.key;
  if (e.key === 'Backspace') display.value = display.value.slice(0, -1);
  if (e.key === 'Enter') calcResult();
  if (e.key === 'Escape') display.value = '';
});

clearHistoryBtn.onclick = () => historyList.innerHTML = '';
