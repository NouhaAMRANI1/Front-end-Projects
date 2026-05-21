let currentNum    = '0';
let previousNum   = '';
let operator      = null;
let shouldReplace = false;

const numberDisplay     = document.getElementById('number');
const expressionDisplay = document.getElementById('expression');

const numBtns      = document.querySelectorAll('[data-num]');
const operatorBtns = document.querySelectorAll('[data-operator]');
const clearBtn     = document.querySelector('[data-action="clear"]');
const equalsBtn    = document.querySelector('[data-action="equals"]');
const signBtn      = document.querySelector('[data-action="sign"]');
const percentBtn   = document.querySelector('[data-action="percent"]');

numBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const num = btn.dataset.num;

    // Handle decimal point
    if (num === '.' && currentNum.includes('.')) return;

    if (shouldReplace) {
      currentNum = num === '.' ? '0.' : num;
      shouldReplace = false;
    } else {
      currentNum = currentNum === '0' && num !== '.'
        ? num
        : currentNum + num;
    }

    updateDisplay();
  });
});

operatorBtns.forEach(btn => {
  btn.addEventListener('click', () => {

    if (operator && !shouldReplace) {
      calculate();
    }

    previousNum = currentNum;
    operator = btn.dataset.operator;
    shouldReplace = true;

    operatorBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    expressionDisplay.textContent = `${previousNum} ${operator}`;
  });
});

equalsBtn.addEventListener('click', () => {
  if (!operator) return;
  expressionDisplay.textContent =
    `${previousNum} ${operator} ${currentNum} =`;
  calculate();
  operator = null;
  operatorBtns.forEach(b => b.classList.remove('active'));
});

clearBtn.addEventListener('click', () => {
  currentNum    = '0';
  previousNum   = '';
  operator      = null;
  shouldReplace = false;
  expressionDisplay.textContent = '';
  operatorBtns.forEach(b => b.classList.remove('active'));
  updateDisplay();
});

signBtn.addEventListener('click', () => {
  currentNum = String(parseFloat(currentNum) * -1);
  updateDisplay();
});

percentBtn.addEventListener('click', () => {
  currentNum = String(parseFloat(currentNum) / 100);
  updateDisplay();
});

function calculate() {
  const a = parseFloat(previousNum);
  const b = parseFloat(currentNum);
  let result;

  if (operator === '+') result = a + b;
  if (operator === '−') result = a - b;
  if (operator === '×') result = a * b;
  if (operator === '÷') result = b !== 0 ? a / b : 'Error';

  currentNum = result === 'Error'
    ? 'Error'
    : String(parseFloat(result.toFixed(10)));

  shouldReplace = true;
  updateDisplay();
}

function updateDisplay() {
  numberDisplay.textContent = currentNum;
}

document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') {
    document.querySelector(`[data-num="${e.key}"]`).click();
  }
  if (e.key === '.') document.querySelector('[data-num="."]').click();
  if (e.key === '+') document.querySelector('[data-operator="+"]').click();
  if (e.key === '-') document.querySelector('[data-operator="−"]').click();
  if (e.key === '*') document.querySelector('[data-operator="×"]').click();
  if (e.key === '/') {
    e.preventDefault();
    document.querySelector('[data-operator="÷"]').click();
  }
  if (e.key === 'Enter' || e.key === '=') equalsBtn.click();
  if (e.key === 'Escape') clearBtn.click();
});
