/*
2. очередь задач
Дан массив:
const tasks = ["email", "report", "backup"];
Написать функцию, которая работает с копией массива: добавляет задачу в
начало и в конец, затем удаляет первую и последнюю задачи. Вернуть оставшийся
массив и обе удалённые задачи. Проверить, что исходный массив не изменился, а
методы возвращают ожидаемые значения.
*/

testCases = [
    ["email", "report", "backup"],
    [],
    ["1", "3", "5", "7", 9],
]

for (let tasks of testCases) {
    const processedTasks = processTasks(tasks);
    console.log(processedTasks != null ? `Remaining tasks: ${processedTasks[0]}, Removed tasks: ${processedTasks[1]}` : "Error processing tasks");
}


function processTasks(tasks) {
    console.log("processTasks ", tasks, "---------------");
    // check if tasks is an array and not empty and contains only strings
    if (!Array.isArray(tasks) || tasks.length === 0) {
        console.log("Error: tasks must be a not empty array")
        return null
    }
    if (!tasks.every(task => typeof task === 'string')) {
        console.log("Error: tasks must contain only strings")
        return null
    }
    newTasks = tasks.slice();
    // add task to the beginning and end
    newTasks.unshift("new_task_start");
    newTasks.push("new_task_end");
    // remove the first and last tasks
    const removedTasks = [newTasks.shift(), newTasks.pop()];
    return [newTasks, removedTasks];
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
