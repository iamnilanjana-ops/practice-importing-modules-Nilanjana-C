function addTask(tasks, task) {
    tasks.push(task);
}

function listTasks(tasks) {
    console.log("Your Tasks:");
    tasks.forEach((t, index) => {
        console.log(`${index + 1}. ${t}`);
    });
}

module.exports = { addTask, listTasks };
