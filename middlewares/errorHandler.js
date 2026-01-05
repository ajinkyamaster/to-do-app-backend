module.exports = function(err, req, res, next){
    console.error(err && err.stack ? err.stack : err);
    if(res.headersSent){
        return next(err);
    }
    if(err.statusCode){
        return res.status(err.statusCode).json({ message: err.message || 'Error' });
    }
    res.status(500).json({ message: 'Something went wrong on the server.' });
};