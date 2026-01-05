const db = require('../data/database');
const Task = require('../models/Task');

class TaskStore {

    constructor(tasks = [], totalTasks = 0) {
        this.tasks = tasks;
        this.totalTasks = totalTasks;
    }

    async addTaskToStoreAndDb(task, res) {

        const newTask = new Task(task);
        await newTask.addTask(res);

        const taskNewlyAddedInDb = await Task.fetchOne(task.title, res);
        
        task.id = taskNewlyAddedInDb._id;

        this.tasks.push(task);
        this.totalTasks++;
    }

    async updateStoreAndDb(updatedTask, res) {

        const taskInDb = new Task(updatedTask);
        await taskInDb.addTask(res);         //this will update the task in db as it already has some id 

        let storedTask;
        for (let i = 0; i < tasks.length; i++) {
            storedTask = tasks[i];

            if (storedTask.id === updatedTask.id) {
                tasks[i] = updatedTask;
            }
        }
    }

    async removeTaskFromStoreAndDb(title, res) {
        const index = tasks.findIndex(task => task.title === title && task.uid === res.locals.uid);

        if (index != -1) {
            tasks.splice(index, 1);
            this.totalTasks--;
        }

        await Task.removeTask(title, res);
    }
}

module.exports = TaskStore;