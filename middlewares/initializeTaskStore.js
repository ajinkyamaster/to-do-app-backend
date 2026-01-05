const TaskStore = require("../models/TaskStore");
const Task = require('../models/Task');

async function initializeTaskStore(req, res, next){
    let taskStore;

    // if(!req.session.taskStore){
    //     taskStore = new TaskStore();
    // }

    // else{
    //     taskStore = new TaskStore(req.session.taskStore.tasks, req.session.taskStore.totalTasks);
    // }

    if(res.locals.isAdmin){
        next();
    }

    const allTasksOfUser = await Task.fetchTasksByUser(res.locals.uid);

    taskStore = new TaskStore(allTasksOfUser, allTasksOfUser.length);

    res.locals.taskStore = taskStore;

    next();
}

module.exports = initializeTaskStore;