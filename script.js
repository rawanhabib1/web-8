let currentOperand = '0';
let previousOperand = '';
let operation = undefined;
let shouldResetScreen = false;

const currentDisplay = document.getElementById('currentOperand');
const previousDisplay = document.getElementById('previousOperand');

function formatNumber(num) {
  return Number(num.toFixed(8)).toString();
}

function updateDisplay() {
  currentDisplay.innerText = currentOperand;
  if (operation != null && previousOperand !== '') {
    previousDisplay.innerText = `${previousOperand} ${operation}`;
  } else {
    previousDisplay.innerText = '';
  }
}

function appendNumber(number) {
  if (shouldResetScreen || currentOperand === 'خطأ') {
    currentOperand = '';
    shouldResetScreen = false;
  }
  if (number === '.' && currentOperand.includes('.')) return;
  if (number === '.' && currentOperand === '') {
    currentOperand = '0.';
    updateDisplay();
    return;
  }
  if (currentOperand === '0' && number !== '.') {
    currentOperand = number;
  } else {
    currentOperand += number;
  }
  updateDisplay();
}

function chooseOperation(op) {
  if (currentOperand === '' || currentOperand === 'خطأ') return;
  if (currentOperand === '.') currentOperand = '0';

  if (previousOperand !== '' && !shouldResetScreen) {
    compute();
    if (currentOperand === 'خطأ') return;
  }
  operation = op;
  previousOperand = currentOperand;
  shouldResetScreen = true;
  updateDisplay();
}

function appendPercent() {
  if (currentOperand === 'خطأ') return;
  if (currentOperand === '.') currentOperand = '0';

  const current = parseFloat(currentOperand);
  if (isNaN(current)) return;

  const prev = parseFloat(previousOperand);
  if (!isNaN(prev) && (operation === '+' || operation === '-')) {
    currentOperand = formatNumber((prev * current) / 100);
  } else {
    currentOperand = formatNumber(current / 100);
  }

  shouldResetScreen = true;
  updateDisplay();
}

function compute() {
  if (operation == null || previousOperand === '' || shouldResetScreen) return;
  if (currentOperand === '.') currentOperand = '0';

  const prev = parseFloat(previousOperand);
  const current = parseFloat(currentOperand);
  if (isNaN(prev) || isNaN(current)) return;

  let computation;
  switch (operation) {
    case '+':
      computation = prev + current;
      break;
    case '-':
      computation = prev - current;
      break;
    case '×':
      computation = prev * current;
      break;
    case '÷':
      if (current === 0) {
        currentOperand = 'خطأ';
        previousOperand = '';
        operation = undefined;
        shouldResetScreen = true;
        updateDisplay();
        return;
      }
      computation = prev / current;
      break;
    default:
      return;
  }

  currentOperand = formatNumber(computation);
  operation = undefined;
  previousOperand = '';
  shouldResetScreen = true;
  updateDisplay();
}

function clearAll() {
  currentOperand = '0';
  previousOperand = '';
  operation = undefined;
  shouldResetScreen = false;
  updateDisplay();
}

function deleteLast() {
  if (shouldResetScreen || currentOperand === 'خطأ') {
    clearAll();
    return;
  }
  if (currentOperand.length === 1 || (currentOperand.length === 2 && currentOperand.startsWith('-'))) {
    currentOperand = '0';
  } else {
    currentOperand = currentOperand.slice(0, -1);
  }
  updateDisplay();
}

document.addEventListener('keydown', function (e) {
  if (document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }

  if ((e.key >= '0' && e.key <= '9') || e.key === '.') {
    appendNumber(e.key);
  } else if (e.key === '+') {
    chooseOperation('+');
  } else if (e.key === '-') {
    chooseOperation('-');
  } else if (e.key === '*') {
    chooseOperation('×');
  } else if (e.key === '/') {
    e.preventDefault();
    chooseOperation('÷');
  } else if (e.key === '%') {
    appendPercent();
  } else if (e.key === 'Enter' || e.key === '=') {
    e.preventDefault();
    compute();
  } else if (e.key === 'Backspace') {
    deleteLast();
  } else if (e.key === 'Escape') {
    clearAll();
  }
});
