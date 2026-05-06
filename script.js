let num1, num2, op;
let operator_is_on = false;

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
    if (num2 === 0) { return "BRO STOP"; }
    return round(num1 / num2);
}

function operate(op, num1, num2) {
    if (op === "+") {
        return add(num1, num2);
    }
    if (op === "-") {
        return subtract(num1, num2);
    }
    if (op === "x") {
        return multiply(num1, num2);
    }
    if (op === "/") {
        return divide(num1, num2);
    }
}

const screen = document.querySelector(".screen");
const numbers = document.querySelectorAll(".numbers > * > button");

numbers.forEach((number) => number.addEventListener("click", () => {
    if (!operator_is_on) {
        if (num1 === undefined) { 
            console.log("im working!");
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
    num1 = undefined; num2 = undefined; op = undefined;
    operator_is_on = false;
    screen.textContent = "";
});

const operators = document.querySelectorAll("#add, #subtract, #multiply, #divide");
let previous_operator;

operators.forEach((operator) => operator.addEventListener("click", () => {
    if (previous_operator !== undefined) { previous_operator.setAttribute("style", 
        "background-color: rgb(178, 226, 255); box-shadow: none;"); }
    operator.setAttribute("style", 
        "background-color: lightskyblue; box-shadow: 0px 0px 16px salmon");
    op = operator.textContent;
    previous_operator = operator;
    screen.textContent = operator.textContent;

    if (num1 === undefined) { return; }
    operator_is_on = true;
}));

const equals = document.querySelector("#equals");
equals.addEventListener("click", () => {
    previous_operator.setAttribute("style", 
        "background-color: rgb(178, 226, 255); box-shadow: none;");
    if (num1 === undefined) { screen.textContent = ""; return; }
    else if (op === undefined) { screen.textContent = num1; return; }
    else if (num2 === undefined) { num2 = num1; }
    screen.textContent = operate(op, num1, num2);
    num1 = Number(screen.textContent);
    op = undefined; num2 = undefined; operator_is_on = false;
})


// easter eggs
const uwu = document.querySelector("#uwu");
const owo = document.querySelector("#owo");