
const display = document.getElementById("display");
const previous = document.getElementById("previous");
const historyList = document.getElementById("history-list");

// Add numbers and operators
function appendValue(value) {

    if (display.value === "Error") {
        display.value = "";
    }

    display.value += value;
}

// Clear everything
function clearDisplay() {
    display.value = "";
    previous.textContent = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {

    const expression = display.value;

    if (expression.trim() === "") {
        return;
    }

    try {

        // Allow only calculator characters
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        const result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        const finalResult = Number(result.toPrecision(12));

        previous.textContent = expression + " =";

        display.value = finalResult;

        addHistory(expression, finalResult);

    } catch (error) {

        display.value = "Error";
        previous.textContent = "";

    }
}

// Add calculation to history
function addHistory(expression, result) {

    const item = document.createElement("li");

    item.textContent = expression + " = " + result;

    historyList.prepend(item);

}

// Clear calculation history
function clearHistory() {
    historyList.innerHTML = "";
}
