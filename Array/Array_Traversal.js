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

// print even and odd num 

 let arr = [10, 5, 8, 20, 7, 9, 15, 18, 3, 30, 99];

 let even =[];
 let odd =[];
  for (let i = 0; i < arr.length; i++){
    if (arr[i] % 2 === 0) {
        
        even.push(arr[i]);
    } 
    else {
        
        odd.push(arr[i]);
    }
}

console.log("Even Numbers:", even);
console.log("Odd Numbers:", odd);

let even = arr.filter(num =>)
 