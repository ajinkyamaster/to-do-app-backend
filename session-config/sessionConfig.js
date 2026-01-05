const expressSession = require('express-session');

const MongoDbStore = require('connect-mongodb-session');

function createSessionStore(){
    const mongoDbStore = MongoDbStore(expressSession);

    const store = new mongoDbStore({

        uri: 'mongodb://localhost:27017',
        databaseName:'todo-app',
        collection: 'session'
    });

    return store;
}

function createSessionConfig(){
    return {
        secret: 'super-secret',
        resave: false,
        saveUninitialized: false,
        store: createSessionStore(),
        cookie:{
            maxAge: 2*24*60*60*1000
        }
    }
}

module.exports = createSessionConfig;