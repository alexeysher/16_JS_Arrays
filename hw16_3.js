/*
3. обработка результатов контрольной
*
Дан массив баллов [78, 45, 90, 67, 45, 100, 39].
Написать функции, которые:
- оставляют только баллы от 60 и выше;
- удаляют повторы;
- сортируют результат по убыванию;
- находят минимальный и максимальный баллы;
- считают среднее значение;
- проверяют с помощью some и every, есть ли неудовлетворительный балл и все ли результаты находятся в диапазоне от 0 до 100.
*/

testCases = [
    [78, 45, 90, 67, 45, 100, 39],
    [],
    ["78", 45, 90, 67, 45, 100, 39],
    [78, 45, 90, 67, 45, 100, 101],
    [78, 45, 90, 67, 45, 100, -1],
    [78, 45, 90, 67, 45, 100, 39.5],
]

for (let fn of [removeMarksBelow60, removeDuplicates, sortDescending, findMinMax, getAverage]) {
    for (let marks of testCases) {
        marks = [...marks];
        const result = fn(marks);
        if (result === null || result === false) {
            console.log("Error processing marks");
        } else if (result === true) {
            console.log(`Processed marks: ${marks}`);
        } else {
            console.log(`Result: ${result}`);
        };
    }
}

function checkMarks(marks) {
    // check if marks is an array and not empty and contains only integers in the range from 0 to 100
    if (!Array.isArray(marks) || marks.length === 0) {
        console.log("Error: marks must be a not empty array")
        return false;
    }
    if (!marks.every(Number.isInteger)) {
        console.log("Error: marks must contain only integers")
        return false;
    }
    if (marks.some((mark) => mark < 0 || mark > 100)) {
        console.log("Error: marks must be in the range from 0 to 100")
        return false;
    }
    return true;
}


function removeMarksBelow60(marks) {
    // removes marks that are below 60 from the given array of marks
    // if given marks is not an array or empty or contains non-integers or out of range returns `false`
    // in other case returns `true`
    console.log("removeMarksBelow60 ", marks, "---------------");
    if (!checkMarks(marks)) {
        return false;
    }
    marks.splice(0, marks.length, ...marks.filter((mark) => mark >= 60));
    return true;
}


function removeDuplicates(marks) {
    // removes duplicates from the given array of marks
    // if given marks is not an array or empty or contains non-integers or out of range returns `false`
    // in other case returns `true`
    console.log("removeDuplicates ", marks, "---------------");
    if (!checkMarks(marks)) {
        return false;
    }
    for (let i = 0; i < marks.length; i++) {
        if (marks.slice(0, i).includes(marks[i])) {
            marks.splice(i, 1);
            i--;
        }
    }
    return true;
}

function sortDescending(marks) {
    // sorts the given array of marks in descending order
    // if given marks is not an array or empty or contains non-integers or out of range returns `false`
    // in other case returns `true`
    console.log("sortDescending ", marks, "---------------");
    if (!checkMarks(marks)) {
        return false;
    }
    marks.sort((a, b) => b - a);
    return true;
}

function findMinMax(marks) {
    // finds the minimum and maximum marks in the given array of marks
    // if given marks is not an array or empty or contains non-integers or out of range returns `null`
    console.log("findMinMax ", marks, "---------------");
    if (!checkMarks(marks)) {
        return null;
    }
    minMark = marks.reduce((min, mark) => mark < min ? mark : min, marks[0]);
    maxMark = marks.reduce((max, mark) => mark > max ? mark : max, marks[0]);
    return [minMark, maxMark];
}

function getAverage(marks) {
    // calculates the average of the given array of marks
    // if given marks is not an array or empty or contains non-integers or out of range returns `null`
    console.log("getAverage ", marks, "---------------");
    if (!checkMarks(marks)) {
        return null;
    }
    const sum = marks.reduce((sum, mark) => sum + mark, 0);
    return sum / marks.length;
}


/*
4. отчёт по температурам за несколько недель
**
Даны вложенные массивы, где каждый внутренний массив содержит измерения
за одну неделю:

*/
