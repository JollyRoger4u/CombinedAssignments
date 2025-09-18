//If the number is positive, negative or zero

/*for(let i = 0; i == 0; i++){

}

let numb = 0;
if(numb = 0) console.log("ZERO") prompt-sync
*/
//user input = dividable by 3 = fizz
// divided by 5 = Buzz
//3 and 5 fizzbuzz %
//input %5 AND ends with 5 = Buzz Buzz
//not divisable by 3 or 5 then number itself

let prompt = require("prompt-sync")();
let numb = prompt("give fookin nomba! ");
console.log(`${numb}`);
if (numb % 3 == 0 && numb % 5 == 0) {
  console.log("DOUBLE KILL!");
} else if (numb % 3 == 0) {
  console.log("divisionalided by THREE");
} else if (numb % 5 == 0) {
  console.log("div by fivor");
} else {
  let numb1 = numb % 3;
  let numb2 = numb % 5;
  console.log(`NOT DIVISABLE - 3 ${numb1}`);
  console.log(`NOT DIVISABLE - 5 ${numb2}`);
}
console.log("wooot");
