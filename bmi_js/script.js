/* console.log("1 kg onions");
console.log("1 litre milk ");
console.log("1 onion dosa");
console.log("drop sis at home");

let name = "akc";
let age = "27";
console.log(name, "'s is", age);
console.log(`${name}'s age is ${age}`);
 */
/* 
let username = prompt("what is ur name?");
let height = Number(prompt("enter ur height."));
let weight = Number(prompt("enter ur weight."));
let heightInMeters = height / 100;

console.log("username :", username);
console.log("height :", Number(height));
console.log("weight :", Number(weight));

let bmi;

{
  bmi = Number((weight / heightInMeters ** 2).toFixed(2));
 */ /* 
  if (bmi < 18.5) {
    console.log(`${username} is thin.`);
  } else if (bmi < 25) {
    console.log(`${username} is normal.`);
  } else {
    console.log(`${username} is fat.`);
  } */

/*   bmi < 18.5
    ? console.log(`${username} is thin.`)
    : bmi > 25
    ? console.log(`${username} is fat.`)
    : console.log(`${username} is normal.`);
}
console.log("bmi", Number(bmi));
console.log(`welcome ${username} to the onboard. ur BMI is ${bmi}`);
 */
let bmiForm = document.querySelector(".bmi-form");
bmiForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const form = e.target;
  const name = form.querySelector("#name").value;
  const weight = +form.querySelector("#weight").value;
  const height = +form.querySelector("#height").value;

  console.log(name, weight, height);
  let heightInMeters = height / 100;
  let bmi = Number((weight / heightInMeters ** 2).toFixed(2));
  console.log("bmi:", bmi);

  let result;
  if (bmi < 18.5) {
    console.log(`${name} is thin.`);
    result = "Thin";
  } else if (bmi < 25) {
    console.log(`${name} is normal.`);
    result = "Normal";
  } else {
    console.log(`${name} is fat.`);
    result = "Fat";
  }

  form.querySelector(
    "#result"
  ).textContent = `${name.toUpperCase()}, your are ${result}.`;
});

document.querySelector("#reset").addEventListener("click", function () {
  bmiForm.querySelector("#name").value = "";
  bmiForm.querySelector("#weight").value = "";
  bmiForm.querySelector("#height").value = "";
  bmiForm.querySelector("#result").textContent = "";
});
