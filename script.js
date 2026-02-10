var inputEl = document.getElementById('temp-input');
var cToFBtn = document.getElementById('cToF');
var fToCBtn = document.getElementById('fToC');
var clearBtn = document.getElementById('clear');
var resultEl = document.getElementById('result');
var errorEl = document.getElementById('error');

// Helper: strict numeric check (allows -123, 12.3, .5, +4)
function isNumericString(str) {
  if (typeof str !== 'string') { return false; }
  var trimmed = str.trim();
  return numericRegex.test(trimmed);
}

// Helper: parse safe number (returns NaN if invalid)
function parseNumber(str) {
  if (isNumericString(str)) {
    return parseFloat(str);
  }
  return NaN;
}

// Conversion functions
function cToF(celsius) {
  // F = C * 9/5 + 32
  return (celsius * 9 / 5) + 32;
}

function fToC(fahrenheit) {
  // C = (F - 32) * 5/9
  return (fahrenheit - 32) * 5 / 9;
}

// Show result (formatted)
function showResult(text) {
  resultEl.textContent = text;
  errorEl.textContent = '';
  console.log('Result:', text);
}

// Show error message
function showError(msg) {
  errorEl.textContent = msg;
  resultEl.textContent = '';
  console.error('Error:', msg);
}

// Clear UI
function clearAll() {
  inputEl.value = '';
  resultEl.textContent = '';
  errorEl.textContent = '';
  inputEl.focus();
}

// Event handlers
cToFBtn.addEventListener('click', function () {
  var raw = inputEl.value;
  var num = parseNumber(raw);

  if (raw.trim() === '') {
    showError('Please enter a temperature value.');
    return;
  }

  if (!isFinite(num)) {
    showError('Please enter a valid number (e.g. 21.5 or -10).');
    return;
  }

  var converted = cToF(num);
  showResult(num.toFixed(2) + ' °C = ' + converted.toFixed(2) + ' °F');
});

fToCBtn.addEventListener('click', function () {
  var raw = inputEl.value;
  var num = parseNumber(raw);

  if (raw.trim() === '') {
    showError('Please enter a temperature value.');
    return;
  }

  if (!isFinite(num)) {
    showError('Please enter a valid number (e.g. 72 or 32.5).');
    return;
  }

  var converted = fToC(num);
  showResult(num.toFixed(2) + ' °F = ' + converted.toFixed(2) + ' °C');
});

clearBtn.addEventListener('click', function () {
  clearAll();
});