//Object traversal-visit every property
//object.key()- return all key

let student = {
    name: "Rahul",
    age: 22,
    marks: 85
};
let keys = Object.keys(student);
console.log(keys); //[ 'name', 'age', 'marks' ]

console.log(Object.values(student)); //[ 'Rahul', 22, 85 ]

console.log(Object.entries(student));//[ [ 'name', 'Rahul' ], [ 'age', 22 ], [ 'marks', 85 ] ]

//2. traverse object using for...in


for( let key in student){
    console.log(key, student[key]);
}

//Object DSA Problem 1 – Count Properties

let student2 = {
    name: "Rahul",
    age: 22,
    marks: 85,
    city: "Pune"
};

let count = 0;

for (let key in student2) {
    count++;
}

console.log("Total properties:", count);

//Object DSA Problem 2 – Find Maximum Marks

let marks = {
    Rahul: 75,
    Amit: 80,
    Priya:90,
    Sneha:75
};

let max = -Infinity;
let topper ="";

for( let student in marks) {
    if (marks[student] > max) {
        max = marks[student];
        topper = student;
    }
}
console.log("Topper:", topper);
console.log("Maximum marks:", max);

// Object DSA Problem 3 – Frequency Counter
let str = "javascript";

let frequency = {};

for (let char of str) {

    if (frequency[char]) {
        frequency[char]++;
    } else {
        frequency[char] = 1;
    }
}

console.log(frequency);

// Object DSA Problem 4 – Find a Particular Student
let students = {
    Rahul: 75,
    Amit: 90,
    Priya: 85
};

let searchName = "Amit";

if (students[searchName] !== undefined) {
    console.log("Marks:", students[searchName]);
} else {
    console.log("Student not found");
}

// Object DSA Problem 5 – Find Minimum Value
let prices = {
    Laptop: 50000,
    Mobile: 20000,
    Tablet: 15000,
    Watch: 5000
};

let min = Infinity;
let cheapestProduct = "";

for (let product in prices) {

    if (prices[product] < min) {
        min = prices[product];
        cheapestProduct = product;
    }
}

console.log(cheapestProduct, min);

// Object Invert key and value problem

function invertObject(obj){
    const inverted = {};
    for (const [key, value] of Object.entries(obj)){
        inverted[value] = key;
    }
    return inverted;
}
console.log(invertObject({a:1, b:2, c:3, d:4, z:26}))