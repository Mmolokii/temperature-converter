# Temperature Converter

A minimal, accessible temperature converter built with plain HTML, CSS and JavaScript.  
Convert between Celsius and Fahrenheit, with input validation, result display, and a clear control.

## Features
- Convert °C → °F and °F → °C
- Input validation (numbers, decimals, negatives)
- Clear button to reset input and results
- Accessible results (aria-live) and semantic markup
- No build step — works by opening index.html

## Tech
- HTML5
- CSS3
- Vanilla JavaScript (ES5-style for learning fundamentals)

## File structure
```
temperature-converter/
│
├── index.html       # Main page with form/UI
├── style.css        # Basic styles and responsive rules
├── app.js           # Conversion logic, validation, DOM wiring
└── README.md
```


## Run locally
1. Clone or download the repository:
```bash
git clone https://github.com/Mmolokii/temperature-converter.git
cd temperature-converter
```

2. Open index.html in your browser:
- macOS / Linux:
```bash
open index.html
```

- Windows (PowerShell):
```bash
start index.html
```

## Usage
1. Enter a temperature (examples: 21, 36.6, -10, .5).
2. Click:
	- Convert °C → °F to convert Celsius to Fahrenheit.
	- Convert °F → °C to convert Fahrenheit to Celsius.
3. Result is shown below the buttons. Use Clear to reset.

## Validation & Behavior
- Accepts numeric input only. Strings like 12abc are rejected.
- Displays helpful error messages for invalid or empty input.
- Results are formatted to two decimal places.
- Screen-readers will be notified of result changes via aria-live.

## Testing checklist
- 0 → C→F yields 32.00 °F
- -40 → C→F and F→C both yield -40.00
- 36.6 → C→F returns expected decimal result
- Non-numeric input → shows validation error
- Clear button clears input and result and returns focus to the input

## Accessibility notes
- Inputs have associated <label> elements.
- Result element uses role="status" + aria-live="polite" for announcements.
- Buttons are native <button> elements for keyboard accessibility.
- Consider adding @media (prefers-reduced-motion: reduce) later to respect reduced-motion preferences.

## Extending this project (ideas)
- Add Kelvin support and a unit selector.
- Add conversion history (list of past conversions).
- Allow Enter key to trigger conversion.
- Persist last conversion using localStorage.