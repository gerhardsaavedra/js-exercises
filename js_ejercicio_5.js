const firstInput = document.querySelector("#first-number");
const secondInput = document.querySelector("#second-number");
const addButton = document.querySelector("#add-button");
const subtractButton = document.querySelector("#subtract-button");
const multiplyButton = document.querySelector("#multiply-button");
const divideButton = document.querySelector("#divide-button");
const result = document.querySelector("#result");

function calculate(operator) {
    if (firstInput.value === "" || secondInput.value === "") {
        result.textContent = "Please enter two numbers.";
        return;
    }

    const firstNumber = Number(firstInput.value);
    const secondNumber = Number(secondInput.value);

    if (operator === "/" && secondNumber === 0) {
        result.textContent = "Cannot divide by zero.";
        return;

    } else if (operator === "+") {
        result.textContent = firstNumber + secondNumber;
    } else if (operator === "-") {
        result.textContent = firstNumber - secondNumber;
    } else if (operator === "*") {
        result.textContent = firstNumber * secondNumber;
    } else if (operator === "/") {
        result.textContent = firstNumber / secondNumber;
    }
}

addButton.addEventListener("click", () => calculate("+"));

subtractButton.addEventListener("click", () => calculate("-"));

multiplyButton.addEventListener("click", () => calculate("*"));

divideButton.addEventListener("click", () => calculate("/"));
