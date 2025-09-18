"Use strict";

//I have tried to make the code and comments easy to read, but I am not sure i succeeded.

//----------------------------My task #1---------------------//

//chosen task: 34. Find Larger Number in Range 40?60

let prompt = require("prompt-sync")();
console.log("please use a number between 40 and 60");
let num1 = Number(prompt("first number please: "));
let num2 = Number(prompt("second number please: "));

if (num1 <= 60 && num1 >= 40) {
  console.log("1 - correct number range");
} else {
  console.log("number 1 is in the wrong range.");
}

if (num2 <= 60 && num2 >= 40) {
  console.log("2 - correct number range");
} else {
  console.log("number 2 is in the wrong range.");
}

if (num1 > num2) {
  console.log(`${num1} > ${num2}`);
} else if (num1 < num2) {
  console.log(`${num1} < ${num2}`);
} else {
  console.log(`${num1} = ${num2}`);
}

//----------------------------My task #2---------------------//

//chosen task: Task 39. Sum Two Integers and Return Based on Range
//Write a JavaScript program to compute the sum of the two given integers.
// If the sum is in the range 50..80 return 65 otherwise return 80.

let prompt = require("prompt-sync")();
let num1 = Number(prompt("first number please: "));
let num2 = Number(prompt("second number please: "));

let total = num1 + num2;
if (total >= 50 && total <= 80) {
  console.log("65");
} else {
  console.log("80");
}
console.log(
  "according to task, this should be a return instead of a console line"
);

//----------------------------My task #3---------------------//

//chosen task: 48. Reverse a Given String
//Write a JavaScript program to reverse a given string.
let prompt = require("prompt-sync")();
let message = String(prompt("write the message to be reversed: "));
let processed = String("");

for (let i = message.length - 1; i >= 0; i--) {
  processed += message[i];
}
console.log(`${processed}`);

//----------------------------My task #4---------------------//

//chosen task: 43. Check Rightmost Digits of Three Numbers

// Write a JavaScript program to check from three given numbers
// (non negative integers) that two or all of them have the same rightmost digit.
let prompt = require("prompt-sync")();
let num1 = String(prompt("first number please: "));
let num2 = String(prompt("second number please: "));
let num3 = String(prompt("third number please: "));

let num1check = "";
let num2check = "";
let num3check = "";

num1check = num1[num1.length - 1];
num2check = num2[num2.length - 1];
num3check = num3[num3.length - 1];
console.log(`${num1check}  ${num2check}  ${num3check}`);
if (
  num1check === num2check ||
  num1check === num3check ||
  num2check === num3check
) {
  console.log("two or more of the input numbers are the same! Wee!");
} else {
  console.log("no match, too bad :( ");
}

//----------------------------My task #5---------------------//

//chosen task: 12. Get Current Website URL

// Write a JavaScript program to get the website URL (loading page).

//Ran out of time, so grabbed a easy one that i could not answer at once.
//this works on a proper webpage, but of course prints undefined in command prompt since no adress available
let adress = document.URL;
console.log(adress);
