// Assignment: Flexible Calculator

// Create a `flexCalc` function that:
// 1. Accepts an **operator string** (`'+'`, `'-'`, `'*'`, `'/'`) as its first parameter.
// 2. Uses **rest** to accept any number of numeric arguments.
function flexCalc(operator, ...numbers) {
  // 1. Handle the "No numbers passed" edge case
  if (numbers.length === 0) {
    if (operator === '+') return 0;
    if (operator === '*') return 1;
    return null;
  }

  // 2. Handle the "Default values" edge case (if only one number is provided)
  // We assume 0 as the second number for addition/subtraction
  // For multiplication/division, we'd usually use 1, but your prompt asks for 0.
  if (numbers.length === 1) {
    if (operator === '+') return numbers[0] + 0;
    if (operator === '-') return numbers[0] - 0;
    if (operator === '*') return numbers[0] * 0; // Results in 0 based on prompt logic
    if (operator === '/') return numbers[0] === 0 ? 'Error: division by zero' : numbers[0] / 1; 
  }

  // 3. Perform the cumulative calculation using reduce
  return numbers.reduce((accumulator, current) => {
    switch (operator) {
      case '+':
        return accumulator + current;
      case '-':
        return accumulator - current;
      case '*':
        return accumulator * current;
      case '/':
        if (current === 0) return 'Error: division by zero';
        // If previous step was already an error string, keep passing it along
        if (accumulator === 'Error: division by zero') return accumulator;
        return accumulator / current;
      default:
        return 'Invalid Operator';
    }
  });
}


// The Bridge (UI to Logic)
function calculate() {
    const rawInput = document.getElementById('numInput').value;
    const operator = document.getElementById('opInput').value;
    const display = document.getElementById('resultDisplay');

    // Convert string input "1, 2, 3" into an array of numbers [1, 2, 3]
    const numArray = rawInput.split(',')
                            .map(n => parseFloat(n.trim()))
                            .filter(n => !isNaN(n)); // Remove empty/bad inputs

    // Call the flexCalc function using SPREAD to turn the array back into arguments
    const result = flexCalc(operator, ...numArray);

    display.innerText = `Result: ${result}`;
}

// 3. Uses **defaults** to assume `0` for missing numbers (if fewer than two are provided).
// 4. Returns the cumulative result.

// ### Example Usage:
// ```javascript
// flexCalc('+', 1, 2, 3, 4) // 10
// flexCalc('*', 2, 3, 4)    // 24
// flexCalc('-', 10)         // 10 - 0 = 10
// flexCalc('/', 20)         // Handle division by zero
// ```

// ### Edge Cases to Handle:
// - **No numbers passed**: Return `0` for `+`, `1` for `*`, or `null` for others.
// - **Division by zero**: Return `'Error: division by zero'`.

// > [!TIP]
// > Implement this using a single function with rest parameters and a `reduce` or a loop.