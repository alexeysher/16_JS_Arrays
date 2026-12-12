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
    [["email", "report", "backup"], ["new_task_start", "new_task_end"]],
    [[], ["new_task_start", "new_task_end"]],
    [["email", null, "backup"], ["new_task_start", "new_task_end"]],
    [["email", "report", "backup"], [null, "new_task_end"]],
    [["email", "report", "backup"], ["new_task_start", null]],
]

for (let [tasks, newTasks] of testCases) {
    // create a copy of the tasks array
    initialTasks = [...tasks];
    console.log(`Initial tasks: ${initialTasks}`);
    // process the tasks
    const [processedTasks, removedTasks] = processTasks(tasks, newTasks[0], newTasks[1]);
    console.log(`Current tasks: ${tasks}`);
    console.log(`Initial tasks unchanged: ${initialTasks.toString() === tasks.toString()}`);
    if (processedTasks === null || removedTasks === null) {
        console.log("Error processing tasks");
    } else {
        console.log(`Processed tasks: ${processedTasks}`);
        console.log(`Removed tasks: ${removedTasks}`);
        console.log(`Removed tasks expected: ${removedTasks.toString() === newTasks.toString()}`);
    }
}


function processTasks(tasks, newTaskStart, newTaskEnd) {
    console.log("processTasks ", tasks, newTaskStart, newTaskEnd);
    // check if tasks is an array and not empty
    if (!Array.isArray(tasks) || tasks.length === 0) {
        console.log("Error: tasks must be a not empty array")
        return [null, null]
    }
    // check if tasks contains only strings
    if (!tasks.every(task => typeof task === 'string')) {
        console.log("Error: tasks must contain only strings")
        return [null, null]
    }
    // check if appended tasks are strings
    if (typeof newTaskStart !== 'string' || typeof newTaskEnd !== 'string') {
        console.log("Error: newTaskStart and newTaskEnd must be strings")
        return [null, null]
    }
    // create a copy of the tasks array
    newTasks = tasks.slice();
    // add task to the beginning and to the end
    newTasks.unshift(newTaskStart);
    newTasks.push(newTaskEnd);
    // remove the first and the last tasks
    const removedTasks = [newTasks.shift(), newTasks.pop()];
    return [newTasks, removedTasks];
}
