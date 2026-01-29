const incrementBtn = document.getElementById("incrementBtn");
const decrementBtn = document.getElementById("decrementBtn");
const incrementby5Btn = document.getElementById("incrementBy5Btn");
const decrementBy5Btn = document.getElementById("deccrementBy5Btn");
const resultElement = document.getElementById("result");
const resetBtn = document.getElementById("resetBtn");
console.log(incrementBtn);
let counter = 0;
incrementBtn.addEventListener("click", function () {
  console.log("clicking");

  counter = counter + 1;
  resultElement.textContent = counter;
});
decrementBtn.addEventListener("click", function () {
  if (counter > 0) {
    counter = counter - 1;
  }
  resultElement.textContent = counter;
});

incrementby5Btn.addEventListener("click", function () {
  counter = counter + 5;
  resultElement.textContent = counter;
});

decrementBy5Btn.addEventListener("click", function () {
  if (counter > 4) {
    counter = counter - 5;
  }
  resultElement.textContent = counter;
});

resetBtn.addEventListener("click", function () {
  counter = 0;
  resultElement.textContent = counter;
});
console.log("other works gng on");
