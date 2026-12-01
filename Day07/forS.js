// For Loop In String 
// for loop is used to access each character of a string one by one 

//print every charcter of a string 
const str = "HELLO";

for (let i = 0; i < str.length; i++) {

    console.log(str[i]);
}

//We use i < str.length, not i <= str.length, 
// because the last valid index is str.length - 1.

// Reverse for loop right to left 
const name = "Hello";
for( let i = name.length -1 ; i>= 0; i-- ){
    console.log(name[i]);
}

//Vowel counting

const vow = "javascript";
let count = 0;

for (let i = 0; i < vow.length; i++) {

    if (
        vow[i] === "a" ||
        vow[i] === "e" ||
        vow[i] === "i" ||
        vow[i] === "o" ||
        vow[i] === "u"
    ) {
        count++;
    }
}

console.log("Vowels:", count); // 3

// convert lowercose letter to uppercase 

const rev = "hello";

let resultr = "";

for (
    let i = 0 ; i< str.length; i++){
        resultr = resultr + rev[i].toUpperCase();

    }
    console.log(resultr); //HELLO

    // count a perticular charater
const str2 = "javascript";
const target = "a";

let count1 = 0;

for (let i = 0; i < str2.length; i++) {

    if (str2[i] === target) {
        count1++;
    }

}

console.log(count1); // 2

