"use strict";

let arrRandomizer = () => {
    let arr = [10];
    let counter = 0;
    let numb = 1;

    while (counter !== 10) {
        numb = Math.floor(Math.random() * 10 +1);
        if(!arr.includes(numb)){
            counter ++;
            arr[counter-1] = numb;
        }
    }
    return `Perfectly randomized order ${arr.join(", ")}`;
}

console.log(arrRandomizer());