function authenticateAdmin(req, res, next){
    if(res.locals.isAdmin){
        next();
    }

   else{
     res.status(401).json({
        message: "User is not an admin, unauthorized access!!"
    });
    next();
   }
}

module.exports = authenticateAdmin;