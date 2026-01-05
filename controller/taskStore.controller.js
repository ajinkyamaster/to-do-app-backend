
const Task = require('../models/Task');

async function addNewTaskToStore(req, res){
    if(!res.locals.isAuth){
        
      return res.status(401).json({
            message: "User not authenticated!"
        });
    }

    const newTask = req.body;

    const taskStore = res.locals.taskStore;

    const existingTask = await Task.fetchOne(newTask.name, res);

    if(existingTask){
        res.status(403).json({
            message: "Task already exists!"
        });
    }

   await taskStore.addTaskToStoreAndDb(newTask, res);


    res.status(200).json({
        newTask: newTask
    });
}

async function updateTaskInStore(req, res){

     if(!res.locals.isAuth){
        
      return res.status(401).json({
            message: "User not authenticated!"
        });
    }
    

    const updatedTask = req.body;

    const taskStore = res.locals.taskStore;

    const existingTask = await Task.fetchOne(updatedTask.name);

    if(!existingTask){
        res.status(404).json({
            message: "Task not found- maybe add one!"
        });
    }

    updatedTask.id = existingTask._id;

    await taskStore.updateStoreAndDb(updatedTask, res);


    res.status(200).json({
        message: "Task updated successfully!"
    })
}

async function removeTaskFromStore(req, res){

     if(!res.locals.isAuth){
        
      return res.status(401).json({
            message: "User not authenticated!"
        });
    }

    const nameOfTask = req.params.title;

    const taskStore = res.locals.taskStore;

    await taskStore.removeTaskFromStoreAndDb(nameOfTask, res);


    res.status(200).json({
        message: "Task removed successfully"
    });

}

async function viewAllTasksForSpecificUser(req, res){

     if(!res.locals.isAuth){
        
      return res.status(401).json({
            message: "User not authenticated!"
        });
    }

    const taskStore = res.locals.taskStore;
    
    res.status(200).json({
        Tasks: taskStore.tasks,
        TotalTasks: taskStore.totalTasks
    })

}



module.exports = {
    addNewTaskToStore: addNewTaskToStore,
    updateTaskInStore: updateTaskInStore,
    removeTaskFromStore, removeTaskFromStore,
    viewAllTasksForSpecificUser: viewAllTasksForSpecificUser
};