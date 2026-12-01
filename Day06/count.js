//count positive , negetive and zero numbers step by step
const arr = [-2, 0, 5, -8, 10, 0];
let positive = 0;
let negative = 0;
let zero = 0;

for (let i = 0; i < arr.length; i++) {

    if (arr[i] > 0) {
        positive++;
    }

    else if (arr[i] < 0) {
        negative++;
    }
    else {
        zero++;
    }

}
console.log("Positive Count:", positive);
console.log("Negative Count:", negative);
console.log("Zero Count:", zero);

//time complexity O(n) 
//space complexity is O(1)

//2. calculate the average of an array
const arr2 = [10, 20, 30, 40, 50];
let sum = 0;

for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];

}
let average = sum / arr.length;
console.log("Total Sum:", sum);
console.log("Average:", average);

