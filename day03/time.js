//what is time complexity
/*
time complexity measure how the number of operations performed by an algorithem grows as the input size increase.
*/



//O(1) constant time
let trees =["mango","lemon","emmli","apple"];

console.log(trees[0]);


//2.  O(n) linear Time

function printTrees(trees){
    for (let i=0; i< trees.length; i++){
        console.log(trees[i]);
    }
}
printTrees(["mango","lemon","emmli","apple"])

// 3. O(n2) Ouadratic time 

function compareTrees(n){
    for (let i = 0; i<n; i++){
        for (let j=0; j<n; j++){
            console.log(i,j);
        }
    }
}
compareTrees(4);


// find how many time loop run
function example(n){
    for(let i=0; i<n; i++){
    console.log("hello");
}
}
example(5); //if input value depends on n then time complexity is O(n)

// example two diffrent loop
function example(n){
    for(i=0; i<n; i++){
        console.log("first loop");
    }
    for(let j=0; j<n; j++){
        console.log("secound loop");
    }
}
example(4,5); //O(2n) = O(n)

// Nested loop
function example(n){
    for (let i=0; i<n; i++){
        for(let j =0; i<n; j++){
            console.log("hello");
        }
    }
}
