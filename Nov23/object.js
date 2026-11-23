// in das we use object to saerch frequncy of any things

const frequncy = {};

frequncy["apple"]=3;
frequncy["mango"]=2;

console.log(frequncy);

//Q1 print all keys of object
const student ={
    name:"Aashutosh",
    role:"Full Stak Engineer",
    salary:50000,
    city:"pune"
};
const key =Object.keys(student);
console.log(key);

//Q2 Sum of all value of object 
const marks ={
    math:90,
    english:95,
    science:80,
    javascript:98
};
const values = Object.values(marks);
console.log(values.length);
let total = 0 ;


for (let i = 0; i< values.length; i++){
    total = total + values[i];

}
console.log("Total Marks", total);

//using for..of 
for(let values of Object.values(marks)){
    total += values;
}
console.log(total);

//
const student1 = {
    name: "Rahul",
    age: 22,
    city: "Pune",
    branch: "Computer Science",
    marks: 85
};
const keys = Object.keys(student1);

console.log(student1);
let totals =0 ;
for(let i= 0; i<keys.length; i++){
    totals += keys[i];
}

console.log(totals);