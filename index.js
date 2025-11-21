const inputEl = document.getElementById("imput-number");
const feetEl = document.getElementById("feet-result");
const gallonEl = document.getElementById("gallons-result");
const poundsEl = document.getElementById("pounds-result");
const convertBtn = document.getElementById("convert");
let inputValue = "";

convertBtn.addEventListener("click", () => {
  let input = Number(inputEl.value);

  feetEl.textContent = `${input} meters = ${(input * 3.281).toFixed(
    3
  )} feet | ${input} feet = ${(input * 0.305).toFixed(3)} meters`;

  gallonEl.textContent = `${input} liters = ${(input * 0.264).toFixed(
    3
  )} gallons | ${input} gallons = ${(input * 3.785).toFixed(3)} liters`;

  poundsEl.textContent = `${input} pounds = ${(input * 0.454).toFixed(
    3
  )} kilograms | ${input} kilograms = ${(input * 2.204).toFixed(3)} pounds`;
});

/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound

1 foot ≈ 0.305 meter
1 gallon ≈ 3.785 liters
1 pound ≈ 0.454 kilograms

*/
