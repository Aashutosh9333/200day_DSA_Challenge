// Remove duplicate characters using for loop and includes()

function removeDuplicates(str) {
    let result = "";

    for (let i = 0; i < str.length; i++) {

        if (!result.includes(str[i])) {
            result += str[i];
        }
    }

    return result;
}

console.log(removeDuplicates("programming"));
console.log(removeDuplicates("banana"));
console.log(removeDuplicates("javascript"));
console.log(removeDuplicates("aabbcc"));
