let arr = [10, 20, 30, 40, 50];

for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}

//backword traversal
for (let i = arr.length - 1; i >= 0; i--) {
    console.log(arr[i]);
}
//conditional traversal

for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
        console.log(arr[i]);
    }
}

//nested traversal
for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
        console.log(arr[i], arr[j]);
    }
}
// while loop
let arr1 = [10, 20, 30];
let i = 0;

while (i < arr1.length) {
    console.log(arr1[i]);
    i++;
}

//forEach loop
let arr2 = [10, 20, 30];

arr.forEach((value, index) => {
    console.log(index, value);
});