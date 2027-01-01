//1. sort employee salaries - asending order

const salaries = [45000, 25000, 60000, 30000, 50000];

function sortSalaries(arr) {

    for (let i = 0; i < arr.length; i++) {

        for (let j = 0; j < arr.length - 1 - i; j++) {

            if (arr[j] > arr[j + 1]) {

                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;

            }
        }
    }

    return arr;
}

console.log(sortSalaries(salaries));
