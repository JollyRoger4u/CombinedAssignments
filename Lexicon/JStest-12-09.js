"use strict"

let arr = [];
let modArr = [];
for (let i = 0; i < 15; i++) {
    arr.push(Math.floor(Math.random() * 100));
}
console.log(`Task 1\nArray created:\n---> ${arr.join(", ")}\n`);

let sortedArr = arr.sort((a, b) => a - b);
console.log(`Task 2\nArray sorted: \n---> ${sortedArr.join(", ")}\n`);

let reversedArr = sortedArr.sort((a, b) => b - a);
console.log(`Task 3\nArray reversed: \n---> ${reversedArr.join(", ")}\n`);

for (let i = 0; i < arr.length; i++) {
    if(arr[i] % 2 === 0) {
        modArr.unshift(arr[i]);
    }else{
        modArr.push(arr[i]);
    }
}
console.log(`Task 4\nArray2 Even first, odd last: \n---> ${modArr.join(", ")}`);