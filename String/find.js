// find duplicate character in sring
let str = "iamfullstackdeveloper";

for (let i = 0; i < str.length; i++){
    let count = 1;
    let visited = false;

    for (let j = 0; j< i; j++){
        if(str[i] === str[j]){
            visited = true;
            break;
        }
    }
    if(visited) continue;

    for(let j = i + 1; j < str.length; j++){
        if(str[i] === str[j]){
            count++;
        }
    }
    if (count > 1){
        console.log(str[i], count);
    }
}

console.log("object");
//aproch 2 -using object recommanded

let freq = {};
for (let i = 0; i < str.length; i++){
    let char = str[i];

    if(freq[char]){
        freq[char]++;
    }else{
        freq[char] = 1;
    }
}
for (let key in freq) {
    if (freq[key] > 1) {
        console.log(key, freq[key]);
    }
}