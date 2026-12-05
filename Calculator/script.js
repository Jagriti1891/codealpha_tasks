
const resultDisplay = document.getElementById("result");
const expressionDisplay = document.getElementById("expression");

let currentInput = "0";
let previousInput = null;
let selectedOperator = null;
let shouldReset = false;

function updateDisplay() {
    resultDisplay.textContent = currentInput;

    if (previousInput !== null && selectedOperator) {
        expressionDisplay.textContent =
            `${previousInput} ${selectedOperator} ${shouldReset ? "" : currentInput}`;
    } else {
        expressionDisplay.textContent = "Ready to calculate";
    }
}

function enterNumber(number) {
    if (currentInput === "Error") {
        currentInput = "0";
    }

    if (shouldReset) {
        currentInput = number === "." ? "0." : number;
        shouldReset = false;
    } else if (number === ".") {
        if (!currentInput.includes(".")) {
            currentInput += ".";
        }
    } else {
        currentInput = currentInput === "0"
            ? number
            : currentInput + number;
    }

    updateDisplay();
}

function chooseOperator(operator) {
    if (currentInput === "Error") return;

    if (selectedOperator && !shouldReset) {
        calculate();
    }

    previousInput = currentInput;
    selectedOperator = operator;
    shouldReset = true;

    updateDisplay();
}

function calculate() {
    if (selectedOperator === null || previousInput === null) return;

    const first = Number(previousInput);
    const second = Number(currentInput);
    let answer;

    switch (selectedOperator) {
        case "+":
            answer = first + second;
            break;

        case "-":
            answer = first - second;
            break;

        case "*":
            answer = first * second;
            break;

        case "/":
            if (second === 0) {
                currentInput = "Error";
                expressionDisplay.textContent = "Cannot divide by zero";
                previousInput = null;
                selectedOperator = null;
                shouldReset = true;
                resultDisplay.textContent = currentInput;
                return;
            }
            answer = first / second;
            break;
    }

    const formattedAnswer = Number(answer.toPrecision(12));

    expressionDisplay.textContent =
        `${previousInput} ${selectedOperator} ${currentInput} =`;

    currentInput = String(formattedAnswer);
    previousInput = null;
    selectedOperator = null;
    shouldReset = true;

    resultDisplay.textContent = currentInput;
}

function clearCalculator() {
    currentInput = "0";
    previousInput = null;
    selectedOperator = null;
    shouldReset = false;

    updateDisplay();
}

function deleteNumber() {
    if (currentInput === "Error" || shouldReset) {
        currentInput = "0";
        shouldReset = false;
    } else {
        currentInput = currentInput.length > 1
            ? currentInput.slice(0, -1)
            : "0";
    }

    updateDisplay();
}


// Button clicks
document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () => {
        enterNumber(button.dataset.number);
    });
});

document.querySelectorAll("[data-operator]").forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

document.querySelector('[data-action="calculate"]')
    .addEventListener("click", calculate);

document.querySelector('[data-action="clear"]')
    .addEventListener("click", clearCalculator);

document.querySelector('[data-action="delete"]')
    .addEventListener("click", deleteNumber);


// Keyboard support
document.addEventListener("keydown", event => {
    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        enterNumber(key);
    } else if (key === ".") {
        enterNumber(".");
    } else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteNumber();
    } else if (key === "Escape") {
        clearCalculator();
    }
});

updateDisplay();
