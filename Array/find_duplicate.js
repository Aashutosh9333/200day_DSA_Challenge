
const customerIds = [101, 102, 103, 101, 104, 102, 105];

function findDuplicates(arr) {
    let seen = new Set();
    let duplicates = new Set();

    for (let i = 0; i < arr.length; i++) {

        if (seen.has(arr[i])) {
            duplicates.add(arr[i]);
        } else {
            seen.add(arr[i]);
        }
    }

    return [...duplicates];
}

console.log(findDuplicates(customerIds));
