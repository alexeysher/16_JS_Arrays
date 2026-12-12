/*
1. обработка чисел
Дан массив:
const numbers = [12, 7, 18, 5, 10, 3, 20];
Написать функции, которые возвращают:
- новый массив чётных чисел с помощью filter;
- новый массив квадратов этих чисел с помощью map;
- сумму чётных чисел с помощью reduce.
Исходный массив должен остаться без изменений.
*/

testCases = [
    [12, 7, 18, 5, 10, 3, 20],
    [],
    ["12", 7, 18, 5, 10, 3, 20],
    [0, -1, -2, -3, -4, -5, -6],
    [1, 3, 5, 7, 9],
    [2, 4, 6, 8, 10],
    [1.5, 2.5, 3.5, 4.5],
]

for (let numbers of testCases) {
    console.log(getEvenNumbers(numbers));
    console.log(getSquaresOfEvenNumbers(numbers));
    console.log(getSumOfEvenNumbers(numbers));
}


function checkNumbers(numbers) {
    // check if numbers is an array and not empty and contains only integers
    if (!Array.isArray(numbers) || numbers.length === 0) {
        console.log("Error: numbers must be a not empty array");
        return false;
    }
    if (!numbers.every(Number.isInteger)) {
        console.log("Error: numbers must contain only integers");
        return false;
    }
    return true;
}


function getEvenNumbers(numbers) {
    // returns array of even number contained in the given array of numbers
    // if given numbers is not an array or empty or contains non-integers returns `null`
    console.log("getEvenNumbers ", numbers, "---------------");
    // check if numbers is a not empty array of integers
    if (!checkNumbers(numbers)) {
        return null;
    }
    return numbers.filter((number) => number % 2 === 0);
}


function getSquaresOfEvenNumbers(numbers) {
    // returns array of squares of even numbers contained in the given array of numbers
    // if given numbers is not an array or empty or contains non-integers returns `null`
    console.log("getSquaresOfEvenNumbers ", numbers, "---------------");
    // get even numbers from the given array of numbers
    const evenNumbers = getEvenNumbers(numbers);
    if (evenNumbers === null) {
        return null;
    };
    return evenNumbers.map((number) => number * number);
}

function getSumOfEvenNumbers(numbers) {
    // returns sum of even numbers contained in the given array of numbers
    // if given numbers is not an array or empty or contains non-integers returns `null`
    console.log("getSumOfEvenNumbers ", numbers, "---------------");
    // get even numbers from the given array of numbers
    const evenNumbers = getEvenNumbers(numbers);
    if (evenNumbers === null) {
        return null;
    };
    return evenNumbers.reduce((sum, number) => sum + number, 0);
}
