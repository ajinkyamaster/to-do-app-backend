const express = require('express');
const router = express.Router();

const adminController = require('../../controller/admin.controller.js');

const adminAuthenticationMiddleware = require('../../middlewares/auth.admin.middleware.js');


router.get('/allUsers', adminAuthenticationMiddleware, adminController.getAllUsers);

router.get('/', adminAuthenticationMiddleware,  adminController.getAllTasksOfAllUsers);

router.get('/:id/tasks', adminAuthenticationMiddleware, adminController.allTasksOfSpecificUser);

module.exports = router;