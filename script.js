const inputField = document.getElementById("inputfield");
const buttons = document.querySelectorAll(".btn");
const clearButton = document.getElementById("clear");
const equalsButton = document.getElementById("equals");

let currentInput = "";
let firstNumber = null;
let operator = null;

function updateDisplay(value) {
  inputField.value = value;
}

function handleNumber(value) {
  currentInput += value;
  updateDisplay(currentInput);
}

function handleOperator(op) {
  if (currentInput === "") return;
  if (firstNumber === null) {
    firstNumber = parseFloat(currentInput);
  } else if (operator) {
    calculate();
  }
  operator = op;
  currentInput = "";
}

function calculate() {
  if (operator === null || currentInput === "") return;
  const secondNumber = parseFloat(currentInput);
  let result = 0;

  switch (operator) {
    case "+": result = firstNumber + secondNumber; break;
    case "-": result = firstNumber - secondNumber; break;
    case "*": result = firstNumber * secondNumber; break;
    case "/":
      if (secondNumber === 0) {
        updateDisplay("Error");
        reset();
        return;
      }
      result = firstNumber / secondNumber;
      break;
  }

  updateDisplay(result);
  firstNumber = result;
  operator = null;
  currentInput = "";
}

function reset() {
  currentInput = "";
  firstNumber = null;
  operator = null;
  updateDisplay("");
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;
    if (!isNaN(value) || value === ".") {
      handleNumber(value);
    } else if (["+", "-", "*", "/"].includes(value)) {
      handleOperator(value);
    } else if (value === "=") {
      calculate();
    } else if (value === "C") {
      reset();
    }
  });
});
