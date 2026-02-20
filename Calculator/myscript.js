// let scientific = document.getElementById("btn-grid-sci");
// let standard = document.getElementById("btn-grid-std")

// let logic_toggle = document.getElementById("logic-script")
// function changeToStandard() {
// scientific.classList.remove("d-flex")
// scientific.classList.add("d-none")
// standard.classList.remove("d-none")
// standard.classList.add("d-flex")
// document.getElementById("current-type").innerHTML = "Standard"
// fun1.classList.add("d-none")
// fun3.classList.add("d-none")
// fun1.classList.remove("d-flex")
// fun3.classList.remove("d-flex")
// logic_toggle.setAttribute("src", "standard-cal-logic.js")
// }
// function changeToScientific() {
// scientific.classList.remove("d-none")
// scientific.classList.add("d-flex")
// standard.classList.remove("d-flex")
// standard.classList.add("d-none")
// document.getElementById("current-type").innerHTML = "Scientific"
// fun1.classList.add("d-flex")
// fun3.classList.add("d-flex")
// fun1.classList.remove("d-none")
// fun3.classList.remove("d-none")
// logic_toggle.setAttribute("src", "scientific-cal-logic.js")
// }

document.querySelectorAll('#trigDropdown + .dropdown-menu .dropdown-item')
    .forEach(btn => {
        btn.addEventListener('click', () => {
            console.log(btn.innerText); // Replace with your calculator logic
        });
    });
var theme = "light";
let fun1 = document.getElementById("function-1")
let fun3 = document.getElementById("function-3")
let logic_toggle = document.getElementById("logic-script")

function changeToStandard() {
    changeMode("standard")
    document.getElementById("current-type").innerHTML = "Standard"
    logic_toggle.setAttribute("src", "standard-cal-logic.js")
    fun1.classList.add("d-none")
    fun3.classList.add("d-none")
    fun1.classList.remove("d-flex")
    fun3.classList.remove("d-flex")
}
function changeToScientific() {
    changeMode("scientific")
    document.getElementById("current-type").innerHTML = "Scientific"
    logic_toggle.setAttribute("src", "scientific-cal-logic.js")
    fun1.classList.add("d-flex")
    fun3.classList.add("d-flex")
    fun1.classList.remove("d-none")
    fun3.classList.remove("d-none")
}
const standardButtons = [
    "%", "CE", "C", "⌫",
    "1/x", "x²", "√x", "÷",
    "7", "8", "9", "×",
    "4", "5", "6", "−",
    "1", "2", "3", "+",
    "+/-", "0", ".", "="
];

const scientificButtons = [
    "2ⁿᵈ", "π", "e", "C", "⌫",
    "x²", "1/x", "|x|", "exp", "mod",
    "√x", "(", ")", "n!", "÷",
    "xʸ", "7", "8", "9", "×",
    "10ˣ", "4", "5", "6", "−",
    "log", "1", "2", "3", "+",
    "ln", "+/-", "0", ".", "="
];

const calculator = document.getElementById("btn-grid")

function renderButtons(buttonSet, column) {
    calculator.innerHTML = "";
    calculator.className = `row row-cols-${column} g-1 flex-grow-1`
    buttonSet.forEach(text => {
        const col = document.createElement("div")
        col.className = "col"

        const btn = document.createElement("button")
        btn.className = (text === "=") ? "btn btn-primary grid-btn-style w-100 h-100 p-3" : "btn btn-light border grid-btn-style w-100 h-100 p-3"
        btn.innerHTML = text;

        col.appendChild(btn);
        calculator.appendChild(col);
    });
}

function changeMode(mode) {
    if (mode === "standard") {
        renderButtons(standardButtons, 4);
    } else {
        renderButtons(scientificButtons, 5);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    changeToStandard()
    renderHistory();
})

function changeTheme() {
    if (theme == "light") {
        document.getElementById("css-link").setAttribute("href", "dark_css.css")
        document.getElementById("menu-icon").setAttribute("src", "images/menu_white.svg")
        document.getElementById("theme-change-btn").classList.remove("btn-light")
        document.getElementById("theme-change-btn").classList.add("btn-dark")
        document.getElementById("theme-change-btn").innerHTML = "Change Theme ☀️"
        document.getElementById("clear-history-btn").classList.remove("btn-light")
        document.getElementById("clear-history-btn").classList.add("btn-dark")
        theme = "dark"
    }
    else if (theme == "dark") {
        document.getElementById("css-link").setAttribute("href", "light_css.css")
        document.getElementById("menu-icon").setAttribute("src", "images/menu_black.svg")
        document.getElementById("theme-change-btn").classList.remove("btn-dark")
        document.getElementById("theme-change-btn").classList.add("btn-light")
        document.getElementById("theme-change-btn").innerHTML = "Change Theme 🌙"
        document.getElementById("clear-history-btn").classList.remove("btn-dark")
        document.getElementById("clear-history-btn").classList.add("btn-light")
        theme = "light"
    }
}