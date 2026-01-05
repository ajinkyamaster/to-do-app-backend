const mongodb = require('mongodb');

const MongoClient = mongodb.MongoClient;

let database;

async function connect(){
    const client = await MongoClient.connect("mongodb://localhost:27017");
    database = client.db('todo-app');
}

function getDB(){
    if(!database){
        throw new Error("No Database found");
    }

    return database;
}

module.exports = {
    connectToDatabase: connect,
    getDB: getDB
}