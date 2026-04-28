const inputNumber = document.getElementById("inputNumber");
const button = document.getElementById("btn");
let lengthBox = document.getElementById("lengthBox");
let volumeBox = document.getElementById("volumeBox");
let massBox = document.getElementById("massBox");
let addedNumber = "";
const meterToFeet = 3.28084;
const feetToMeter = 0.3048;
const litersToGallon = 0.219969;
const gallonsToLiters = 4.54609;
const kiloToPound = 2.20462;
const poundToKilo = 0.453592;

button.addEventListener("click", function () {
  addedNumber = inputNumber.value;
  renderSentence();
});

function renderSentence() {
  let lengthSentence = `<p>${addedNumber} meters = ${(addedNumber * meterToFeet).toFixed(2)} feet | ${addedNumber} feet = ${(addedNumber * feetToMeter).toFixed(2)} meters</p>`;
  lengthBox.innerHTML = lengthSentence;

  let volumeSentence = `<p>${addedNumber} liters = ${(addedNumber * litersToGallon).toFixed(2)} gallons | ${addedNumber} gallons = ${(addedNumber * gallonsToLiters).toFixed(2)} liters</p>`;
  volumeBox.innerHTML = volumeSentence;

  let massSentence = `<p>${addedNumber} kilograms = ${(addedNumber * kiloToPound).toFixed(2)} pounds | ${addedNumber} pounds = ${(addedNumber * poundToKilo).toFixed(2)} kilograms</p>`;
  massBox.innerHTML = massSentence;
}
