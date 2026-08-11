const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const addBtn = document.getElementById("addBtn");
const output = document.getElementById("output");
const subtractBtn = document.getElementById("subtractBtn");

function addition(event) {
    event.preventDefault();
    let result = Number(num1.value) + Number(num2.value);
    output.innerHTML = "Addition Result:"+ result;
   
}
 addBtn.addEventListener("click", addition);

 function subtract(event) {
    event.preventDefault();
    let result = Number(num1.value) - Number(num2.value);
    output.innerHTML = "subtract Result:" + result;
   
}
 subtractBtn.addEventListener("click", subtract);