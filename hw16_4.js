/*
4. отчёт по температурам за несколько недель
**
Даны вложенные массивы, где каждый внутренний массив содержит измерения
за одну неделю:
const temperatures = [
    17, 20, 24, 26, 19],
    [15, 28, 31, 18, 22],
    [21, 23, 27, 30, 16]
];
Создать программу, которая:
- проверяет, что все значения — числа;
- объединяет измерения в один массив;
- считает минимум, максимум и среднюю температуру;
- выбирает дни с температурой от 25 градусов;
- находит первое значение выше 30;
- считает среднюю температуру для каждой недели;
- сортирует копию всех измерений по убыванию;
- собирает текстовый отчёт с помощью map и join.
Здесь можно использовать every, flat, reduce, filter, find, map, sort и компаратор
*/

testCases = [
    [
        [17, 20, 24, 26, 19],
        [15, 28, 31, 18, 22],
        [21, 23, 27, 30, 16]
    ],
    [],
    [
        [17, 20, 24, 26, 19],
        [15, 28, 31, 18, 22],
        []
    ],
    [
        ["17", 20, 24, 26, 19],
        [15, 28, 31, 18, 22],
        [21, 23, 27, 30, 16]
    ],
    [
        [null, 20, 24, 26, 19],
        [15, 28, 31, 18, 22],
        [21, 23, 27, 30, 16]
    ],
    [
        [undefined, 20, 24, 26, 19],
        [15, 28, 31, 18, 22],
        [21, 23, 27, 30, 16]
    ],
    [
        [Infinity, 20, 24, 26, 19],
        [15, 28, 31, 18, 22],
        [21, 23, 27, 30, 16]
    ]
]

for (let temperatures of testCases) {
    processTemperatures(temperatures);
}


function printTemperaturesString(title,temperatures) {
    console.log(`${title} = [`);
    for (let week of temperatures) {
        console.log('   ', week)
    }
    console.log("]");
}

function processTemperatures(temperatures) {
    console.log("processTemperatures ", "---------------");
    printTemperaturesString("Input temperatures", temperatures);
    if (!checkTemperatures(temperatures)) {
        return false;
    }
    const allTemperatures = temperatures.flat();
    console.log("All temperatures:", allTemperatures);
    const minTemp = allTemperatures.reduce((min, temp) => temp < min ? temp : min, allTemperatures[0]);
    console.log("Minimum temperature:", minTemp);
    const maxTemp = allTemperatures.reduce((max, temp) => temp > max ? temp : max, allTemperatures[0]);
    console.log("Maximum temperature:", maxTemp);
    const avgTemp = allTemperatures.reduce((sum, temp) => sum + temp, 0) / allTemperatures.length;
    console.log("Average temperature:", avgTemp);
    const hotDays = allTemperatures.filter(temp => temp >= 25);
    console.log("Hot days (>= 25):", hotDays);
    const firstAbove30 = allTemperatures.find(temp => temp > 30);
    console.log("First temperature above 30:", firstAbove30);
    const weeklyAverages = temperatures.map(week => week.reduce((sum, temp) => sum + temp, 0) / week.length);
    console.log("Weekly averages:", weeklyAverages);
    const sortedTemperatures = temperatures.map(week => [...week].sort((a, b) => b - a));
    printTemperaturesString("Sorted temperatures (descending)", sortedTemperatures);
    const report = temperatures.map((week, weekIndex) => {
        return week.map((temp, dayIndex) => `Week ${weekIndex + 1}, Day ${dayIndex + 1}: ${temp}°C`).join('\n');
    }).join('\n');
    console.log("Temperature report:\n" + report);
    return true;
}

function checkTemperatures(temperatures) {
    // check if temperatures is an array and not empty and contains only arrays of numbers
    if (!Array.isArray(temperatures) || temperatures.length === 0) {
        console.log("Error: temperatures must be a not empty array")
        return false;
    }
    if (temperatures.some(week => !Array.isArray(week) || week.length === 0 || !week.every(temp => Number.isFinite(temp)))) {
        console.log("Error: temperatures must contain only not empty arrays of numbers")
        return false;
    }
    return true;
}

