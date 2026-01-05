require('dotenv').config();
const express = require('express');
const app = express();
const db = require('./data/database');
const expressSession = require('express-session');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const authRoutes = require('./routes/auth.routes');
const taskRoutes = require('./routes/task.routes');
const adminRoutes = require('./routes/admin/admin.routes');

const authMiddleware = require('./middlewares/auth.middleware');
const createSessionConfig = require('./session-config/sessionConfig');
const initializeTaskStoreForRespectiveUser = require('./middlewares/initializeTaskStore');
const errorHandler = require('./middlewares/errorHandler');

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static('public'));

// CORS & Rate limiting (basic)
app.use(cors());
app.set('trust proxy', 1);
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

app.use(expressSession(createSessionConfig()));

// attach auth info to res.locals
app.use(authMiddleware);

app.use(initializeTaskStoreForRespectiveUser);

app.use('/auth', authRoutes);
app.use('/tasks', taskRoutes);
app.use('/admin', adminRoutes);

// error handler (centralized)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

db.connectToDatabase().then(function(){
    app.listen(PORT, () => {
        console.log(`Server started on port ${PORT}`);
    });
}).catch(err => {
    console.error('Failed to connect to DB', err);
    process.exit(1);
});
