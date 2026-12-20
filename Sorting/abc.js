let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
 
for (let i = 0; i < alphabet.length; i++){
    console.log(alphabet[i]);

}

for (let i = alphabet.length-1; i>=0; i--) {
    console.log(alphabet[i]);
}

for (let i = 0; i < alphabet.length; i++) {

    if (
        alphabet[i] === "A" ||
        alphabet[i] === "E" ||
        alphabet[i] === "I" ||
        alphabet[i] === "O" ||
        alphabet[i] === "U"
    ) {
        console.log(alphabet[i]);
    }
}

for (let i = 0; i < alphabet.length; i += 2){
    console.log(alphabet[i]);
}
for (let i = 0; i < alphabet.length; i += 3){
    console.log(alphabet[i]);
}