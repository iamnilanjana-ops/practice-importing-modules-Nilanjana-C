const path = require('path');
const taskManager = require('./TaskManager');
const fileHandler = require('./fileHandler');

// Create path for tasks.json inside the same folder
const filePath = path.join(__dirname, 'tasks.json');

// 1. Load existing tasks
let tasks = fileHandler.loadTasks(filePath);

// 2. Add new tasks
taskManager.addTask(tasks, "Learn Node.js");
taskManager.addTask(tasks, "Practice LaunchCode");

// 3. List tasks
taskManager.listTasks(tasks);

// 4. Save tasks
fileHandler.saveTasks(filePath, tasks);
