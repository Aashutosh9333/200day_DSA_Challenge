//String is a sequence o fcharacters used to represent text
const name = "Rahul";
const city = "Pune";
const language = "JavaScript";

let str = "RAHUL";

console.log(str[0]);        // R
console.log(str[1]);        // A
console.log(str[4]);        // L
console.log(str.length);    // 5
console.log(str[str.length - 1]); // L

//original string does not change  but we create a new string
str = "A" + str.slice(1);
console.log(str); //AAhul

const str1 = "JavaScript";

console.log(str1.length);          // 10
console.log(str1.toUpperCase());   // JAVASCRIPT
console.log(str1.toLowerCase());   // javascript
console.log(str1.includes("Script")); // true
console.log(str1.indexOf("S"));    // 4
console.log(str1.slice(0, 4));     // Java