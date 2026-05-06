let num1, num2, op;
let operator_is_on = false;
let equals_is_previous_action = false;
let num1_decimal_pt_is_added = false;
let num2_decimal_pt_is_added = false;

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

function reset_previous_operator(previous_operator) {
    if (previous_operator === undefined) { return; }
    previous_operator.setAttribute("style", 
        "background-color: rgb(178, 226, 255); box-shadow: none;");
}

const screen = document.querySelector(".screen");
const numbers = document.querySelectorAll(".numbers > * > button");

numbers.forEach((number) => number.addEventListener("click", () => {
    if (!operator_is_on) {
        if (num1 === undefined) {
            if (number.textContent === ".") { num1 = "0."; }
            else if (number.textContent === "+/-") {num1 = "-0"; }
            else { num1 = number.textContent; }
        } else {
            if (number.textContent === "+/-") {
                num1 = Number(-num1).toString();
            }
            else {
                num1 = num1 + number.textContent;
            }
        }
        screen.textContent = num1;
    }
    else {
        if (num2 === undefined) {
            if (number.textContent === ".") { num2 = "0."; }
            else if (number.textContent === "+/-") {num2 = "-0"; }
            else { num2 = number.textContent; }
        } else {
            if (number.textContent === "+/-") {
                num2 = Number(-num2).toString();
            }
            else {
                num2 = num2 + number.textContent;
            }
        }
        screen.textContent = num2;
    }
}));

const clear = document.querySelector("#clear");

clear.addEventListener("click", () => {
    num1 = undefined; num2 = undefined; op = undefined;
    operator_is_on = false;
    num1_decimal_pt_is_added = false; num2_decimal_pt_is_added = false;
    screen.textContent = "";
    reset_previous_operator(previous_operator);
    
    const easter_eggs = document.querySelectorAll("img");
    easter_eggs.forEach((image) => image.remove());
});

const operators = document.querySelectorAll("#add, #subtract, #multiply, #divide");
let previous_operator;

operators.forEach((operator) => operator.addEventListener("click", () => {
    reset_previous_operator(previous_operator);
    operator.setAttribute("style", 
        "background-color: lightskyblue; box-shadow: 0px 0px 16px salmon");
    op = operator.textContent;

    if (operator_is_on) {
        let prev_op = previous_operator.textContent;
        screen.textContent = operate(prev_op, Number(num1), Number(num2));
        num1 = screen.textContent;
        num2 = undefined;
        // sorry im too lazy to fix code duplication orz
        num1_decimal_pt_is_added = false;
        for (let digit of num1) {
            if (digit === ".") { num1_decimal_pt_is_added = true;}
        }
        num2_decimal_pt_is_added = false;
    }
    else { screen.textContent = operator.textContent; }

    previous_operator = operator;

    if (num1 === undefined) { return; }
    operator_is_on = true;
}));

const equals = document.querySelector("#equals");
equals.addEventListener("click", () => {
    reset_previous_operator(previous_operator);
    
    if (num1 === undefined) { screen.textContent = ""; return; }

    if (num1.at(num1.length - 1) === ".") {
        num1 = Number(num1 + "0").toString();
    }

    if (op === undefined) { screen.textContent = num1; return; }
    if (num2 === undefined) { num2 = num1; }
    
    if (num2.at(num2.length - 1) === ".") {
        num2 = Number(num2 + "0").toString();
    }

    screen.textContent = operate(op, Number(num1), Number(num2));
    num1 = screen.textContent;
    op = undefined; num2 = undefined; operator_is_on = false;

    num1_decimal_pt_is_added = false;
    for (let digit of num1) {
        if (digit === ".") { num1_decimal_pt_is_added = true;}
    }
    num2_decimal_pt_is_added = false;

    equals_is_previous_action = true;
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