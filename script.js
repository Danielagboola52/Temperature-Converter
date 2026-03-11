const tempInput  = document.getElementById('tempInput');
const fromUnit   = document.getElementById('fromUnit');
const toUnit     = document.getElementById('toUnit');
const convertBtn = document.getElementById('convertBtn');
const result     = document.getElementById('result');
const themeToggle = document.getElementById('themeToggle');
const html        = document.documentElement;

// ── Theme toggle ──────────────────────────────────────
themeToggle.addEventListener('click', () => {
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
});

// ── Enable button only when all 3 fields are filled ───
function checkFields() {
  const allFilled = tempInput.value.trim() !== '' &&
                    fromUnit.value          !== '' &&
                    toUnit.value            !== '';
  convertBtn.disabled = !allFilled;
}

tempInput.addEventListener('input',  checkFields);
fromUnit.addEventListener('change',  checkFields);
toUnit.addEventListener('change',    checkFields);

// ── Conversion logic ──────────────────────────────────
function convert(value, from, to) {
  if (from === to) return value;

  let celsius;
  if (from === 'Celsius')    celsius = value;
  if (from === 'Fahrenheit') celsius = (value - 32) * 5 / 9;
  if (from === 'Kelvin')     celsius = value - 273.15;

  if (to === 'Celsius')      return celsius;
  if (to === 'Fahrenheit')   return celsius * 9 / 5 + 32;
  if (to === 'Kelvin')       return celsius + 273.15;
}

convertBtn.addEventListener('click', () => {
  const value     = parseFloat(tempInput.value);
  const from      = fromUnit.value;
  const to        = toUnit.value;
  const converted = convert(value, from, to);
  const rounded   = Math.round(converted * 10) / 10;

  result.textContent = `${value} ${from} = ${rounded} ${to}`;
});