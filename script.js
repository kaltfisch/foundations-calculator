function add(num1, num2) {
    return num1 + num2;
}

function subtract(num1, num2) {
    return num1 - num2;
}

function multiply(num1, num2) {
    return num1 * num2;
}

function divide(num1, num2) {
    if (num2 === 0) { return "ERROR"; }
    return num1 / num2;
}

let num1, num2, operator;

function operate(operator, num1, num2) {
    if (operator === "+") {
        return add(num1, num2);
    }
    if (operator === "-") {
        return subtract(num1, num2);
    }
    if (operator === "*") {
        return multiply(num1, num2);
    }
    if (operator === "/") {
        return divide(num1, num2);
    }
}

const screen = document.querySelector(".screen");
const numbers = document.querySelectorAll(".numbers > * > button");

numbers.forEach((number) => number.addEventListener("click", () => {
    if (true) { // if operator is selected
        if ( num1 === undefined) { num1 = Number(number.textContent); }
        else { num1 = Number(num1.toString() + number.textContent); }
    }
    else {
        if ( num2 === undefined) { num2 = Number(number.textContent); }
        else { num2 = Number(num2.toString() + number.textContent); }
    }
    screen.textContent += number.textContent;
    console.log(`num1: ${num1}, num2: ${num2}`);
}));

const clear = document.querySelector("#clear");

clear.addEventListener("click", () => {
    num1 = undefined; num2 = undefined; operator = undefined;
    screen.textContent = "";
});