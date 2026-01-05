const db = require('../data/database');
const bcrypt = require('bcryptjs');

class User{
    
    static async saveUser(enteredName, enteredEmail, enteredPassword, role){
        const hashedPassword = await bcrypt.hash(enteredPassword, 12);
        const newUser = {
            name: enteredName,
            email: enteredEmail, 
            password: hashedPassword,
            role: role
        }
        await db.getDB().collection('users').insertOne(newUser);
    }

    static async getUser(enteredEmail){
        const email = enteredEmail;
        const user = await db.getDB().collection('users').findOne({email: email});
        return user;
    }

    static async getAllUsersInDb(){
        return db.getDB().collection('users').find({role: 'user'}).toArray();
    }

}

module.exports = User;