/* let result = Number(prompt("enter the result"));

if (result >= 25) {
  console.log(`result is : ${result} you are excellent.`);
} else if (result >= 20) {
  console.log(`result is : ${result} you are good.`);
} else {
  console.log(`result is : ${result} you are average.`);
}
console.log(typeof result);
 
--------------------------------------------------------------------------------
"use Strict";
const number = [10, 20, 30, 40, 50];
const firstHighestNumber = number.find(function (value) {
  return value > 25;
});
console.log(firstHighestNumber);

const firstHighestNumberPosition = number.findIndex(function (value) {
  return value > 25;
});
console.log(firstHighestNumberPosition);

const marks = [70, 55, 45, 40, 80];
const atleastOneStudentPassed = marks.some(function (value) {
  return value > 35;
});
console.log(atleastOneStudentPassed);

const allStudentsPassed = marks.every(function (value) {
  return value > 35;
});
console.log(allStudentsPassed);
---------------------------------------------------------------------------------------
*/

"use strict";
var value = 100;
const addArrowFunction = (a, b) => a + b;
console.log(addArrowFunction(3, 3));

const myObject = {
  value: 42,
  regularFunction: function () {
    console.log("Regular Function:", this.value);
  },

  arrowFunction: () => {
    console.log("Regular Function:", this.value);
  },
};
myObject.regularFunction();
myObject.arrowFunction();
