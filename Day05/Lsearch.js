// Search for an element in an array (linear search)

const arr = [10,20,30,40,50];

const target = 30;

let foundIndex = -1;
 for (let i = 0; i< arr.length; i++){
    if(arr[i] === target){
        foundindex = i;

    
    break;
 }}
 if(foundIndex !== -1){
    console.log("Element found at index:", foundIndex);

 }else {
    console.log("Element not found");
 }

 // Reverse an array without using reverse()

 let left =0;
 let right =arr.length -1;
 while(left  < right){
    let temp = arr[left];
    arr[left] =arr[right];
    arr[right] =temp;
    left++;
    right --;

 }
 console.log(arr);