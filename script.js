function round(num) {
    return Math.round(num * 10000000) / 10000000;
}

function add(num1, num2) {
    return round(num1 + num2);
}

function subtract(num1, num2) {
    return round(num1 - num2);
}

function multiply(num1, num2) {
    return round(num1 * num2);
}

function divide(num1, num2) {
    if (num2 === 0) { return "ERROR"; }
    return round(num1 / num2);
}

let num1, num2, op;

function operate(op, num1, num2) {
    if (op === "+") {
        return add(num1, num2);
    }
    if (op === "-") {
        return subtract(num1, num2);
    }
    if (op === "*") {
        return multiply(num1, num2);
    }
    if (op === "/") {
        return divide(num1, num2);
    }
}

const screen = document.querySelector(".screen");
const numbers = document.querySelectorAll(".numbers > * > button");

numbers.forEach((number) => number.addEventListener("click", () => {
    if (op === undefined) { // if operator is selected
        if ( num1 === undefined) { 
            num1 = Number(number.textContent);
            screen.textContent = number.textContent;
        }
        else { 
            num1 = Number(num1.toString() + number.textContent);
            screen.textContent += number.textContent;
        }
    }
    else {
        if (num2 === undefined) {
            num2 = Number(number.textContent);
            screen.textContent = number.textContent;
        }
        else {
            num2 = Number(num2.toString() + number.textContent);
            screen.textContent += number.textContent;
        }
    }
}));

const clear = document.querySelector("#clear");

clear.addEventListener("click", () => {
    num1 = undefined; num2 = undefined; operator = undefined;
    screen.textContent = "";
});

const operators = document.querySelectorAll(".operators > button");

operators.forEach((operator) => operator.addEventListener("click", () => {
    op = operator.textContent;
    screen.textContent = operator.textContent;
}));