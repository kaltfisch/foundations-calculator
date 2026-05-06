let num1, num2, op;
let operator_is_on = false;
let equals_is_previous_action = false;
let decimal_point_is_added = false;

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
    if (decimal_point_is_added && number.textContent === ".") { return; }
    if (!operator_is_on) {
        if (num1 === undefined) { 
            if (!decimal_point_is_added && number.textContent === ".") {
                num1 = 0.0;
                decimal_point_is_added = true;
            }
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
    
    const easter_eggs = document.querySelectorAll("img");
    easter_eggs.forEach((image) => image.remove());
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
function show_image(src, width, height, alt) {
  var img = document.createElement("img");
  img.src = src;
  img.width = width;
  img.height = height;
  img.alt = alt;
  
  // spawn easter egg at a random position
  img.style.position = 'absolute';
  img.style.top = document.body.clientHeight * Math.random() + 'px';
  img.style.left = document.body.clientWidth * Math.random() + 'px';

  document.body.appendChild(img);
}

const uwu = document.querySelector("#uwu");
uwu.addEventListener("click", () => {
    show_image("images/spinning-cat.gif", 100, 200, "spinning cat");
});
const owo = document.querySelector("#owo");
owo.addEventListener("click", () => {
    show_image("images/nyan-cat.gif", 200, 100, "nyan cat");
});