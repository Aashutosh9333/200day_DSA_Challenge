//String is one of the most important topic because many real-world problem involve processing , searching, comparing , and modyfying text 
// we use string alogrithms in 
/*
search engines , google search
text editers
login and registration validation

//1. Traversal means visiting each character one by one 
// print every character 
*/
let str  = "FARM";
for (let i = 0; i< str.length; i++) {
    console.log(str[i]);
  
    }

//2. Reverse a String 
let reversed = "";
for( let i = str.length - 1 ; i >= 0; i--){
    reversed += str [i];
}
console.log(reversed);//MRAF

//3. Two pointer means using two indexs to solve a problem efficiently
// problem : check whether a string is a palindrome.
// palindrome reads the same forward and backward. 

function isPalindrome(str) {
    let left = 0;
    let right = str.length - 1;

    while (left < right) {
        if (str[left] !== str[right]) {
            return false;
        }

        left++;
        right--;
    }

    return true;
}

console.log(isPalindrome("MADAM")); // true
console.log(isPalindrome("HELLO")); // false
console.log(isPalindrome("LEVEL"));

//4. Anagram : Two strings are anagram if they contain the same characters with the same 
// frequencies regardless of order
function isAnagram(str1, str2) {

    if (str1.length !== str2.length) {
        return false;
    }

    let frequency = {};

    for (let char of str1) {
        frequency[char] = (frequency[char] || 0) + 1;
    }

    for (let char of str2) {
        if (!frequency[char]) {
            return false;
        }

        frequency[char]--;
    }

    return true;
}

console.log(isAnagram("listen", "silent")); // true

//6. Sliding Window - is used to solve problem involving continuous portions of a string 
//problem - find the longest substring without repeating characters.

function longestUniqueSubstring(str) {
    let seen = new Map();

    let left = 0;
    let maxLength = 0;

    for (let right = 0; right < str.length; right++) {

        let char = str[right];

        if (seen.has(char) && seen.get(char) >= left) {
            left = seen.get(char) + 1;
        }

        seen.set(char, right);

        maxLength = Math.max(
            maxLength,
            right - left + 1
        );
    }

    return maxLength;
}

console.log(longestUniqueSubstring("abcabcbb"));

// 3

//7. String Searching - means finding one string inside another string
let text = "I love JavaScript";
let pattern = "JavaScript";

console.log(text.includes(pattern)); // true

//8. Stack with Strings 
// A stack follows LIFO(Last In, First Out)
//Problem Check whether bracket are balanced 
function isValid(str) {
    let stack = [];

    for (let char of str) {

        if (char === '(' || char === '{' || char === '[') {
            stack.push(char);
        } else {
            let last = stack.pop();

            if (
                (char === ')' && last !== '(') ||
                (char === '}' && last !== '{') ||
                (char === ']' && last !== '[')
            ) {
                return false;
            }
        }
    }

    return stack.length === 0;
}

console.log(isValid("({[]})")); // true
console.log(isValid("({[})"));  // false