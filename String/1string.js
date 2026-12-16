// string is sequence of character
let name = "Ashutosh";
let city = "Pune";
let str = "JavaScript";

console.log(str[1]);//a
console.log(str.length);//10

//type of string - can create string in three way
let name1 ='Aashutosh'; //single Quates
let name2 ="Aashutosh";

//Templet Literals
let message =`hello ${name}`;
console.log(message);

//In JavaScript, strings are immutable.
// Immutable means that once a string is created, its individual characters cannot be changed directly.

let str2 = "JavaScript";
str2[0]= "T";
console.log(str2);//Javescript
/*
Why?

Because JavaScript does not allow direct modification of individual string characters.
But you can create a new string:
Here, a new string is created and assigned to the variable.
*/
str2 = "T"+str2.slice(1);
console.log(str2);//Tavascript