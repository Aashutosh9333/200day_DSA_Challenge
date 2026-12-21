const marks = {
    maths: 80,
    science: 95,
    english: 70,
    javascript: 98
};
const values = Object.values(marks);
let max =values[0];
for(let i=0; i < values.length; i++){
    if( values[i]>max){
        max = values[i]
    }
   
    
}
console.log(max);

// find min value of object properties

const prices = {
    mobile: 15000,
    laptop: 55000,
    headphones: 2000,
    keyboard: 1200,
    mouse: 500
};
const minval = Object.values(prices);
let minv = minval[0];
for(let i=0; i < minval.length; i++){
    if( minval[i]<minv){
        minv = minval[i]
    }
   
    
}
console.log(minv);

// find the key of the maximum calue
const marks1 = {
    maths: 80,
    science: 95,
    english: 70,
    javascript: 98,
    computer: 90
};
const entries = Object.entries(marks1);

let max1 = -Infinity;
let subject = "";

for( let i= 0; i< entries.length; i++){
    let currentSubject = entries[i][0];
    let currentMarks = entries[i][1];

    if(currentMarks > max1){
        max1 = currentMarks;
        subject = currentSubject;
    }
}
 console.log("subject" ,subject);
 
console.log("Maximum Marks:", max1);
let min1 = Infinity;
let subject1 = "";

for( let i= 0; i< entries.length; i++){
    let currentSubject = entries[i][0];
    let currentMarks = entries[i][1];

    if(currentMarks < min1){
        min1 = currentMarks;
        subject1 = currentSubject;
    }
}
 console.log("subject" ,subject1);
 
console.log("Minimum Marks:", min1);