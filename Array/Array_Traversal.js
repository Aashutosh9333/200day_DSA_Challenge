// Count Positive number in an array
const numbers = [ 4, 6, -8, 3, -1, 7, 10];

let count = 0;
let Positive = [];

for (let i = 0 ; i< numbers.length; i++){
    if(numbers[i] > 0){
        count ++;
        Positive.push(numbers[i]);

    }
}
console.log(count);//5
console.log("Positive Numbers: " ,Positive);

//using filter method

let postive = numbers.filter(num => num > 0);
console.log("Positive number", postive.length);
console.log("Positive number", postive);
