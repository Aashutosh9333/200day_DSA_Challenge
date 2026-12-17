function isPalindrome(str){
    let reversed ="";

    for (let i = str.length-1; i>=0; i--) {
        reversed = reversed + str[i];

    }
    if(str === reversed){
        return true;
    }else{
        return false;
    }
}
console.log(isPalindrome("MADAM")); // true
console.log(isPalindrome("HELLO")); // false
console.log(isPalindrome("LEVEL")); // true



function isP(str){
    let rev = "";

    for(let i = str.length-1 ; i>=0; i--){
        rev = rev +str[i];
    }
    if(str === rev ){
        return true;
    }else{
        return false;
    }
}
console.log(isP("madam"));
console.log(isP("sir"));

function isp(str){
    let reversed = str.splite("").reversed().join("");
    return str === reversed  ;
}
console.log(isP("madam"));


let mark = 68 ;
if(mark >= 40){
    console.log("pass");

}else{
    console.log("fail");
}
function result(mark1){
    if(mark1 >= 40){
    return "pass";
}else{
    return "fail";
}
}
const result1 = result(55);
console.log(result1);

//palindrome approch - two pointer

function ispalindrometp(str){
    let left = 0;
    let right = str.length-1;

    while(left <right){
        if(str[left] !== str[right]){
            return false;
        }
        left++;
        right--;

    }
    return true;


}
console.log(isPalindrome("MADAM")); // true