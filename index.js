const inputNumber = document.getElementById("inputNumber");
const button = document.getElementById("btn");
let lengthBox = document.getElementById("lengthBox");
let volumeBox = document.getElementById("volumeBox");
let massBox = document.getElementById("massBox");
let addedNumber = "";
const lengthSentence = button.addEventListener("click", function getNumber() {
  addedNumber = inputNumber.value;
});
getNumber();
