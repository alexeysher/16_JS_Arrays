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
    console.log(getSquares(numbers));
    console.log(getSumOfEvenNumbers(numbers));
}


function checkArray(numbers) {
    // check if numbers is an array and not empty and contains only integers
    if (!Array.isArray(numbers) || numbers.length === 0) {
        console.log("Error: numbers must be a not empty array")
        return false
    }
    if (!numbers.every(Number.isInteger)) {
        console.log("Error: numbers must contain only integers")
        return false
    }
    return true;
}


function getEvenNumbers(numbers) {
    // returns array of even number contained in the given array of numbers
    // if given numbers is not an array or empty or contains non-integers returns `null`
    console.log("getEvenNumbers ", numbers, "---------------");
    // check if numbers is a not empty array of integers
    if (!checkArray(numbers)) {
        return null;
    }
    return numbers.filter((number) => number % 2 === 0);
}


function getSquares(numbers) {
    // returns array of squares of numbers contained in the given array of numbers
    // if given numbers is not an array or empty or contains non-integers returns `null`
    console.log("getSquares ", numbers, "---------------");
    // check if numbers is a not empty array of integers
    if (!checkArray(numbers)) {
        return null;
    }
    return numbers.map((number) => number * number);
}

function getSumOfEvenNumbers(numbers) {
    // returns sum of even numbers contained in the given array of numbers
    // if given numbers is not an array or empty or contains non-integers returns `null`
    console.log("getSumOfEvenNumbers ", numbers, "---------------");
    // check if numbers is a not empty array of integers
    const evenNumbers = getEvenNumbers(numbers);
    if (evenNumbers === null) {
        return null;
    };
    return evenNumbers.reduce((sum, number) => sum + number, 0);
}

/*
2. очередь задач
Дан массив:
const tasks = ["email", "report", "backup"];
Написать функцию, которая работает с копией массива: добавляет задачу в
начало и в конец, затем удаляет первую и последнюю задачи. Вернуть оставшийся
массив и обе удалённые задачи. Проверить, что исходный массив не изменился, а
методы возвращают ожидаемые значения.
*/

function processTasks(tasks) {
    // check if tasks is an array and not empty and contains only strings
    if (!Array.isArray(tasks) || tasks.length === 0) {
        console.log("Error: tasks must be a not empty array")
        return null
    }
    if (!tasks.every(task => typeof task === 'string')) {
        console.log("Error: tasks must contain only strings")
        return null
    }
    newTasks = [...tasks];
    // add task to the beginning and end
    newTasks.unshift("new_task_start");
    newTasks.push("new_task_end");
    // remove the first and last tasks
    const removedTasks = [newTasks.shift(), newTasks.pop()];
    return { remainingTasks: newTasks, removedTasks };
}

/*
3. обработка результатов контрольной
*
Дан массив баллов [78, 45, 90, 67, 45, 100, 39].
Написать функции, которые:

оставляют только баллы от 60 и выше;

удаляют повторы;

сортируют результат по убыванию;

находят минимальный и максимальный баллы;

считают среднее значение;

проверяют с помощью some и every, есть ли неудовлетворительный балл и
все ли результаты находятся в диапазоне от 0 до 100.
*/

/*
4. отчёт по температурам за несколько недель
**
Даны вложенные массивы, где каждый внутренний массив содержит измерения
за одну неделю:

*/
