const express = require('express');
const taskStoreController = require('../controller/taskStore.controller');

const router = express.Router();

router.get('/allTasks', taskStoreController.viewAllTasksForSpecificUser);

router.post('/addTask', taskStoreController.addNewTaskToStore);

router.post('/removeTask/:name', taskStoreController.removeTaskFromStore);



module.exports = router;
