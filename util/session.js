function createUserSession(req, user, res){
    req.session.uid = user._id.toString();
    req.session.user = user;

    req.session.save(function(){
        res.status(200).json({
            message: "Login successful, User session created!!"
        });
    })
}

function destroyUserSession(req, res){
    req.session.uid = null;
    req.session.user = null;
    
    res.status(200).json({
        message: "Logged out successfully!!"
    });
}

module.exports = {
    createUserSession: createUserSession,
    destroyUserSession: destroyUserSession
}