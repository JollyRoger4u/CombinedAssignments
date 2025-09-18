/*Write a function which calculates the average of the numbers in a given array.
Note: Empty arrays should return 0.
"use strict"

function findAverage(array) {
    let total = 0;
    for(let j = 0; j < array.length; j++) {

        total += array[j];
    }
    total /= array.length;
    if(total === 0 || isNaN(total)){return 0}
    else{
        return total;
    }
}


console.log(findAverage([13,1,2,5,23,66,777]))
console.log(findAverage([0]));
console.log(findAverage([]));*/

/*Implement a function which convert the given boolean value into its string representation.

Note: Only valid inputs will be given.*/

    //const booleanToString = (b) => (b === true) ? "true" : "false"
//const booleanToString = (b) => b.toString();
//console.log(booleanToString(true));
/*
function findNeedle(haystack) {
    for (let i = 0; i < haystack.length; i++) {
        if (haystack[i] === 'needle'){
            return `found the needle at position ${i}`;
        }
    }
}
console.log(findNeedle(["hay", "junk", "hay", "hay", "moreJunk", "needle", "randomJunk"]));



function doubleChar(str) {
    let result = String("");
    for (let i = 0; i < str.length; i++) {
        result += str.charAt(i);
        result += str.charAt(i);
    }
    return result;
}
console.log(doubleChar("pung"));
 */

function toCamelCase(str){
    let nMsg;
    str.forEach((item) => {
        
    })
    nMsg = str.replaceAll("-" , "").replaceAll("_","");
    //nMsg = nMsg.replace('_', '*');
    return nMsg;
}

console.log(toCamelCase('the-stealth_warrior'));