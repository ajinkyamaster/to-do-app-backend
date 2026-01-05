const User = require('../models/User');
const Task = require('../models/Task')

const TaskStore = require('../models/TaskStore');


async function getAllUsers(req, res){
    const allUsers = await User.getAllUsersInDb();
    
    if(!allUsers || allUsers.length == 0){
        res.status(204).json({
            message: "No Users in the database found!"
        });
    }

    res.status(200).json({
        Users: allUsers
    });
}

async function allTasksOfSpecificUser(req, res){
    const userId = req.params.id;

    const tasksOfUser = await Task.fetchTasksByUser(userId);

    if(!tasksOfUser || tasksOfUser.length === 0){
        res.status(204).json({
            message: "Task list of the specified user id empty!"
        });
    }

    res.status(200).json({
        TasksOfUser: tasksOfUser
    });
}

async function getAllTasksOfAllUsers(req, res){
    const allUsers = await User.getAllUsersInDb();

    const Data = [];

    for(const user of allUsers){
        const allTasks = await Task.fetchTasksByUser(user._id);

        const userObj = {
            UserName: user.name,
            UserTasks: allTasks
        }

        Data.push(userObj);
    }

    if(Data.length === 0){
        res.status(204).json({
            message: "No users and tasks found!"
        })
    }

    res.status(200).json({
        Data: Data
    })
}

module.exports = {
    getAllTasksOfAllUsers: getAllTasksOfAllUsers,
    getAllUsers: getAllUsers,
    allTasksOfSpecificUser: allTasksOfSpecificUser
}