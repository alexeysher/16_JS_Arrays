function getRandomNumber(min, max) {
    if (!Number.isInteger(min) || !Number.isInteger(max) || min > max) {
        console.log("wrong value")
        return null
    }
    return Math.floor(Math.random() * (max - min + 1)) + min
}

function getSportLotoNumbers(count, min, max) {
    const size = max - min + 1 //1....36
    if (!Number.isInteger(min) ||
        !Number.isInteger(max) ||
        min > max || !Number.isInteger(count) || count < 0 || count > size) {
        console.log("wrong value")
        return null
    }
    const numbers = []
    while (numbers.length < count) {
        const candidate = getRandomNumber(min, max);
        if (!numbers.includes(candidate)) {
            numbers.push(candidate)
        }
    }
    return numbers.sort((a, b) => b - a)
}

function statistics(numbers) {
    if (!Array.isArray(numbers) || numbers.length === 0) {
        console.log("wrong value")
        return null
    }
    if (!numbers.every(Number.isFinite)) {
        console.log("wrong value")
        return null
    }
    const totals = numbers.reduce((acc, number) => {
        acc.sum += number;
        if (number % 2 === 0)
            acc.even++;
        else acc.odd++;
        return acc;

    }, {sum: 0, even: 0, odd: 0});

    return {
        min: numbers[numbers.length - 1],
        max: numbers[0],
        average: Math.round((totals.sum / numbers.length) * 10) / 10,
        evenCount: totals.even,
        oddCount: totals.odd
    }
}

function formatStatistic(stat){
    return [
        `Minimum ${stat.min}`,
        `Maximum ${stat.max}`,
        `Average ${stat.average}`,
        `Even number ${stat.evenCount}`,
        `Odd number ${stat.oddCount}`
    ].join('\n')
}

function runSportLoto(){
    const numbers =
        getSportLotoNumbers(5,1,36)
    if (numbers===null) return;
    const stats = statistics(numbers);
    if(stats===null) return;
    const data = formatStatistic(stats);
    console.log(numbers)
    console.log(data)
}
console.log(statistics([5,2,8,1,4]
    .sort((a, b) => b - a)))
runSportLoto();