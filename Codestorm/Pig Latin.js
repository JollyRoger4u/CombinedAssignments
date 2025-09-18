"use strict"

/*Move the first letter of each word to the end of it,
then add "ay" to the end of the word.
Leave punctuation marks untouched.*/

let modStr = "ay"
let modMsg;
let fChar;
let wtf;
function pigIt(str){
    fChar = str.charAt(0);
    modMsg = str.replace(str[0], "");
    fChar = fChar + modStr;
    modMsg = modMsg.substring(
    //console.log(fChar);
    //console.log(modMsg);
    for(let i = 0,  len = modMsg.length; i <= len; i++){
        if(modMsg[i] === " "){
            console.log(i);
            //console.log(modMsg);
           //modMsg = modMsg.substring(0, i) + modStr //+ modMsg.substring(i+3);
           //modMsg = modMsg.substring(i, i+3) + modStr + modMsg.substring(i+5);
            console.log(modMsg);


        }

    }
    modMsg = modMsg + "ay";
    console.log(modMsg);

}


console.log(pigIt("Pig latin is cool"));
//const duplicates = array.filter((item, index) => array.indexOf(item) !== index);