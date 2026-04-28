const inputNumber = document.getElementById("inputNumber");
const button = document.getElementById("btn");
let lengthBox = document.getElementById("lengthBox");
let volumeBox = document.getElementById("volumeBox");
let massBox = document.getElementById("massBox");
let addedNumber = "";

button.addEventListener("click", function () {
  addedNumber = inputNumber.value;
  renderSentence();
});

function renderSentence() {
  let lengthSentence = `<p>${addedNumber} meters = 65.616 feet | ${addedNumber} feet = 6.096 meters</p>`;
  lengthBox.innerHTML = lengthSentence;

  let volumeSentence = `<p>${addedNumber} liters = 5.284 gallons | ${addedNumber} gallons = 75.708 liters</p>`;
  volumeBox.innerHTML += volumeSentence;

  let massSentence = `<p>${addedNumber} kilograms = 44.092 pounds | ${addedNumber} pounds = 9.072 kilograms</p>`;
  massBox.innerHTML += massSentence;
}
