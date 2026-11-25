//Q1 print all element of array
const arr = [10,20,30,40,50];
for (let i =0; i<arr.length; i++){
    console.log(arr[i]);
}
//Q2 find sum of all array alement
let sum =0;
for (let i =0; i< arr.length; i++){
    sum += arr[i];

}
console.log("Total sum:", sum);

// find the maximum number in an array
let max = arr[0];

for(let i=1; i< arr.length; i++){
    if (arr[i]>max){
        max =arr[i]
    }
}
console.log("maximum number:", max);

// find the minimum number in an array
 let min = arr[0];
 for(let i= 1; i< arr.length; i++){
    if(arr[i]<min){
        min =arr[i]
    }
 }
 console.log("minimum number:", min);

 //Q5 count even and odd numbers 

 const arra = [10, 15, 20, 25, 30, 35, 40];
 let even =0;
 let odd =0;

 for( let i=0; i< arra.length; i++){
    if(arra[i] % 2 === 0){
        even++;
    }else{
        odd++;
    }
 }
 console.log("Even Count:", even);
 console.log("Odd Count:", odd);