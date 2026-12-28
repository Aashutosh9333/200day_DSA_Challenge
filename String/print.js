let str = "Aashutosh";

for( let i =0 ;i < str.length; i++){
    console.log(str[i]);
}
//while loop

let i = 0;
while(i <str.length){
    console.log(str[i]);
    i++;
}

//for loop 
for ( let char of str) {
    console.log(char);
}
//function
function printchar(){
    for (let i = 0; i < str.length; i++) {
        console.log(i,str[i]);
        
    }
}
printchar("Hello");

//first char 
console.log(str[i]);
console.log(i,str[i]);

console.log(str[0]);
console.log(str[str.length-1]);