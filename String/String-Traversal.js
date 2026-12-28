let str ="Aashutosh";
for (let i = 0; i < str.length; i++) {
    console.log(str[i]);
}

//while loop
let i = 0;
while(i < str,length){
    console.log(str[i]);
    i++;
}

// 1. reverse string
function reverseString(str){
    let reversed ="";
    for(let i = str.length -1; i>=0; i--){
        reversed = reversed+ str[i];
    }
    return reversed;
}
console.log(reverseString("Aashutosh"));

function reverseString(str1) {
    let reversed = "";

    for (let i =str1.length-1; i>=0; i--) {
        reversed = reversed + str1[i];
    }

    return reversed;
}
console.log(reverseString("MADAM"));

//Two pointer -swap technique
function reverseString1(str1){
let arr = str1.split(""); //convert string intoarray
let left = 0; // initialize two pointer
let right = arr.length -1 ;

while(left<right){
    let temp = arr[left];
    arr[left] = arr[right];
    arr[right]= temp;
    left++;
    right--;

}
return arr.join("");

}
console.log(reverseString1("Hello"));