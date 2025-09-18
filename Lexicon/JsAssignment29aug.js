"use strict";
let prompt = require("prompt-sync")();

/*****************************************************************************************/
/***** TASK 1 PRIME NUMBERS                                                              */
/*     This one took me ages, since i was locked in on one solution that just didnt work */
/*                                                                                       */
/*****************************************************************************************/

let num = 2;
let isPrime = true;
let primeCounter = 0;
while (primeCounter < 20) {
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      isPrime = false;
    }
  }
  num++;

  if (isPrime === true) {
    console.log(` ${num - 1}`);
    primeCounter++;
  } else {
    isPrime = true;
  }
}

/***************************************************************************************/
/***** TASK 2 Calculator                                                               */
/***************************************************************************************/

let currcalc = Number(0);
let input1 = Number;
let operator = "";
console.log(
  "\nenter your numbers and operators one at the time, or = to receive the sum\n"
);

currcalc = Number(prompt("number? "));

while (operator !== "=") {
  operator = prompt("operator? ");

  if (operator === "+") {
    input1 = Number(prompt("number? "));
    currcalc += input1;
  } else if (operator === "-") {
    input1 = Number(prompt("number? "));
    currcalc -= input1;
  } else if (operator === "*") {
    input1 = Number(prompt("number? "));
    currcalc *= input1;
  } else if (operator === "/") {
    input1 = Number(prompt("number? "));
    currcalc /= input1;
  } else if (operator === "=") {
    console.log(`\n total: ${currcalc}`);
  } else {
    console.log("Unknown operator");
    break;
  }
}

/***************************************************************************************/
/***** TASK 3 GUESSING GAME                                                            */
/***************************************************************************************/

let goal = Math.floor(Math.random() * 100) + 1;
let guess = 0;
let numGuess = 0;

console.log(
  "Welcome to the guessing game! The number is somwhere between 1 and 100. \n You have 10 guesses \nGood luck!\n"
);
console.log("type 555 to end the game\n");

guess = Number(prompt("give me your guess! "));
while (guess !== goal && numGuess < 9) {
  if (guess == "555") {
    break;
  } else if (guess < 1) {
    console.log(
      "your guess is outside the span of the game, you silly goose\n"
    );
    guess = Number(prompt("give me your guess! "));
  } else if (guess > 100) {
    console.log(
      "your guess is outside the span of the game, you silly goose\n"
    );
    guess = Number(prompt("give me your guess! "));
  } else if (guess < goal) {
    console.log("too low!\n");
    numGuess++;
    console.log(`used guesses: ${numGuess}`);
    guess = Number(prompt("give me your guess! "));
  } else if (guess > goal) {
    console.log("too high!\n");
    numGuess++;
    console.log(`used guesses: ${numGuess}`);
    guess = Number(prompt("give me your guess! "));
  } else {
    console.log("Not a number, try again\n");
    guess = Number(prompt("give me your guess! "));
  }
}
console.log(`\nYour guess was: ${guess} the correct number was: ${goal}\n`);
if (guess == goal) {
  console.log(
    "------------------------------------> VICTORY <----------------------------------------"
  );
}
