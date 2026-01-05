
function checkAuthenticated(req, res, next){
    const uid = req.session.uid;

    if(uid){
        res.locals.isAuth = true;
        res.locals.uid = uid;
        if(req.session.user.role == 'admin'){
            res.locals.isAdmin = true;
        }
    }

    next();
}

module.exports = checkAuthenticated