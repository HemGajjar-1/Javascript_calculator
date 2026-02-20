const display = document.getElementById("textbar-1");
const expressionDisplay = document.getElementById("textbar-2");

let currentInput = "";
let fullExpression = "";

// ======================= DISPLAY =======================

function updateDisplay() {
    display.innerText = currentInput || "0";
    expressionDisplay.innerText = fullExpression;
}

// ======================= BUTTON HANDLER =======================

document.addEventListener("click", function (e) {
    const btn = e.target.closest("button");
    if (!btn) return;

    const value = btn.innerText.trim();
    if (!value) return;

    if (!isNaN(value)) {
        appendNumber(value);
    }
    else if (value === ".") {
        appendDot();
    }
    else if (["+", "−", "×", "÷", "mod", "^"].includes(value)) {
        appendOperator(value);
    }
    else if (value === "(" || value === ")") {
        appendBracket(value);
    }
    else if (value === "=") {
        calculate();
    }
    else if (value === "C") {
        clearAll();
    }
    else if (value === "CE") {
        clearEntry();
    }
    else if (value === "⌫") {
        backspace();
    }
    else if (value === "+/-") {
        toggleSign();
    }
    else if (value === "%") {
        percentage();
    }
    else if (value === "1/x") {
        reciprocal();
    }
    else if (value === "x²") {
        square();
    }
    else if (value === "√x") {
        squareRoot();
    } else if (value === "π") {
        insertConstant("Math.PI");
    }
    else if (value === "e") {
        insertConstant("Math.E");
    }
    else if (value === "|x|") {
        wrapFunction("Math.abs");
    }
    else if (value === "exp") {
        wrapFunction("Math.exp");
    }
    else if (value === "mod") {
        appendOperator("mod");
    }
    else if (value === "n!") {
        factorial();
    }
    else if (value === "xʸ") {
        appendOperator("^");
    }
    else if (value === "10ˣ") {
        wrapFunction("pow10");
    }
    else if (value === "log") {
        wrapFunction("Math.log10");
    }
    else if (value === "ln") {
        wrapFunction("Math.log");
    } else if (value === "sin") {
        wrapFunction("Math.sin");
    } else if (value === "cos") {
        wrapFunction("Math.cos");
    } else if (value === "tan") {
        wrapFunction("Math.tan");
    } else if (value === "sec") {
        if (!currentInput) return;
        fullExpression += `(1 / Math.cos(${currentInput}))`;
        currentInput = "";
        updateDisplay();
    } else if (value === "csc") {
        if (!currentInput) return;
        fullExpression += `(1 / Math.sin(${currentInput}))`;
        currentInput = "";
        updateDisplay();
    } else if (value === "cot") {
        if (!currentInput) return;
        fullExpression += `(1 / Math.tan(${currentInput}))`;
        currentInput = "";
        updateDisplay();
    } else if (value === "hyp") {
        if (!currentInput) return;
        fullExpression += `Math.sinh(${currentInput})`;
        currentInput = "";
        updateDisplay();
    }
});

// ======================= INPUT FUNCTIONS =======================
console.log(Math.sin(30))
function appendNumber(number) {
    currentInput += number;
    updateDisplay();
}

function appendDot() {
    if (!currentInput.includes(".")) {
        if (currentInput === "") {
            currentInput = "0.";
        } else {
            currentInput += ".";
        }
    }
    updateDisplay();
}

function appendOperator(op) {
    if (currentInput === "" && fullExpression === "") return;

    if (currentInput !== "") {
        fullExpression += currentInput;
        currentInput = "";
    }

    fullExpression += " " + op + " ";
    updateDisplay();
}

function appendBracket(bracket) {
    if (currentInput !== "") {
        fullExpression += currentInput;
        currentInput = "";
    }

    fullExpression += bracket;
    updateDisplay();
}
function insertConstant(value) {
    if (currentInput !== "") {
        fullExpression += currentInput;
        currentInput = "";
    }

    fullExpression += value;
    updateDisplay();
}
function wrapFunction(fnName) {
    if (!currentInput) return;

    if (fnName === "pow10") {
        fullExpression += `Math.pow(10, ${currentInput})`;
    } else {
        fullExpression += `${fnName}(${currentInput})`;
    }

    currentInput = "";
    updateDisplay();
}
// ======================= EXTRA BUTTONS =======================

// CE — clears only current number
function clearEntry() {
    currentInput = "";
    updateDisplay();
}

// +/- — toggle positive/negative
function toggleSign() {
    if (!currentInput) return;

    currentInput = (parseFloat(currentInput) * -1).toString();
    updateDisplay();
}

// % — percentage (currentInput / 100)
function percentage() {
    if (!currentInput) return;

    let percentValue = parseFloat(currentInput);

    // Extract last operator and first number
    let expressionParts = fullExpression.trim().split(" ");

    if (expressionParts.length >= 2) {
        let firstNumber = parseFloat(expressionParts[0]);
        let operator = expressionParts[1];

        if (operator === "+" || operator === "−") {
            percentValue = firstNumber * percentValue / 100;
        }
        else if (operator === "×" || operator === "÷") {
            percentValue = percentValue / 100;
        }
    } else {
        percentValue = percentValue / 100;
    }

    currentInput = percentValue.toString();
    updateDisplay();
}

// 1/x — reciprocal
function reciprocal() {
    if (!currentInput) return;

    let num = parseFloat(currentInput);

    if (num === 0) {
        currentInput = "Error";
    } else {
        currentInput = (1 / num).toString();
    }

    updateDisplay();
}

// x² — square
function square() {
    if (!currentInput) return;

    let num = parseFloat(currentInput);
    currentInput = (num * num).toString();
    updateDisplay();
}

// √x — square root
function squareRoot() {
    if (!currentInput) return;

    let num = parseFloat(currentInput);

    if (num < 0) {
        currentInput = "Error";
    } else {
        currentInput = Math.sqrt(num).toString();
    }

    updateDisplay();
}

// ======================= CALCULATION =======================

function calculate() {
    if (currentInput !== "") {
        fullExpression += currentInput;
    }

    if (fullExpression === "") return;

    try {
        let jsExpression = fullExpression
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-")
            .replace(/mod/g, "%")
            .replace(/\^/g, "**");

        let result = eval(jsExpression);

        if (result === Infinity || isNaN(result)) {
            throw "Math Error";
        }

        addToHistory(fullExpression + " =", result);

        currentInput = result.toString();
        fullExpression = "";

        updateDisplay();

    } catch {
        currentInput = "Error";
        fullExpression = "";
        updateDisplay();
    }
}

// ======================= EDITING =======================

function clearAll() {
    currentInput = "";
    fullExpression = "";
    updateDisplay();
}

function backspace() {
    if (currentInput !== "") {
        currentInput = currentInput.slice(0, -1);
    } else {
        fullExpression = fullExpression.slice(0, -1);
    }
    updateDisplay();
}

// ======================= HISTORY =======================

function addToHistory(expression, result) {
    let history = JSON.parse(localStorage.getItem("calcHistory")) || [];

    history.unshift({ expression, result });

    localStorage.setItem("calcHistory", JSON.stringify(history));

    renderHistory();
}

function renderHistory() {
    const historyList = document.getElementById("history-list");
    if (!historyList) return;

    historyList.innerHTML = "";

    let history = JSON.parse(localStorage.getItem("calcHistory")) || [];

    history.forEach(item => {
        const div = document.createElement("div");
        div.className = "history-item mb-2 p-2 rounded text-end";

        div.innerHTML = `
            <div class="text-secondary">${item.expression}</div>
            <div class="fw-bold">${item.result}</div>
        `;

        div.addEventListener("click", () => {
            currentInput = item.result.toString();
            fullExpression = "";
            updateDisplay();
        });

        historyList.appendChild(div);
    });
}

function clearHistory() {
    localStorage.removeItem("calcHistory");
    renderHistory();
}

// Load history on page load
renderHistory();
updateDisplay();