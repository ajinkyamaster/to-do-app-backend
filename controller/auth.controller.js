const User = require('../models/User');
const bcrypt = require('bcryptjs');
const util = require('../util/session');


async function postLogin(req, res){
    const enteredEmail = req.body.email;
    const enteredPassword = req.body.password;

    const existingUser = await User.getUser(enteredEmail);

    if(!existingUser){
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isValid = await bcrypt.compare(enteredPassword, existingUser.password);
    if(!isValid){
        return res.status(401).json({ message: 'Invalid email or password' });
    }

          util.createUserSession(req, existingUser, res);
    }


async function postSignup(req, res){
    const enteredName = req.body.name;
    const enteredEmail = req.body.email;
    const enteredPassword = req.body.password;
    const role = 'user'; // force default role to prevent privilege escalation

    await User.saveUser(enteredName, enteredEmail, enteredPassword, role);

    res.status(201).json({
        message: "User created successfully!!"
    });
   
}

 function getLogout(req, res){
        util.destroyUserSession(req, res);
 }



module.exports = {
    postLogin: postLogin,
    postSignup: postSignup,
    getLogout: getLogout
}