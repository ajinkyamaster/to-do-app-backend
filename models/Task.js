const db = require('../data/database');
const mongodb = require('mongodb');

class Task {

    constructor(task) {
        this.title = task.title;
        this.description = description.name;
        this.deadline = task.deadline;
        this.status = task.status;

        if (task.id) {
            this.id = task.id;
        }
    }

       static fetchOne(taskTitle, res){
        return db.getDB().collection('tasks').findOne({uid: res.locals.uid, title: taskTitle});
    }

    async addTask(res) {

        if (this.id) {
            const updatedTask = {
                title: this.title,
                description: this.description,
                deadline: this.deadline,
                status: this.status
            }

            const taskId = new mongodb.ObjectId(this.id);

            await db.getDB().collection('tasks').updateOne({_id: taskId, uid: res.locals.uid}, {$set: {
                title: updatedTask.title,
                description: updatedTask.description,
                deadline: updatedTask.deadline,
                status: updatedTask.status
            }});
        }

        else {
            const userId = res.locals.uid;

            const taskObj = {
                uid: userId,
                title: this.title,
                description: this.description,
                deadline: this.deadline,
                status: this.status
            }
            await db.getDB().collection('tasks').insertOne(taskObj);
        }
    }

    static async getAllTasks(){
        const allTasks = await db.getDB().collection('tasks').find().toArray();

        return allTasks;
    }

    static async removeTask(title){
        await db.getDB().collection('tasks').deleteOne({uid: res.locals.uid, title: title});
    }

    static fetchTasksByUser(uid){
        return db.getDB().collection('tasks').find({uid: uid}).toArray();
    }
}

module.exports = Task;