const jwt = require('jsonwebtoken')

const User= require('../models/user.model')
const catchAsyncErrors =require('../middlewares/catchAsyncErrors')
const ErrorHandler = require('../utils/errorHandler');

exports.isAuthenticatedUser= catchAsyncErrors(async(req,res,next)=>{
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){

        token = req.headers.authorization.split(' ')[1];

    }
    if(!token){
        return next(new ErrorHandler('Login first to access the resource',401));
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET);

    req.user= await User.findById(decode.id);

    next()

});

//handling users roles
exports. authorizeRoles = (...roles)=>{
    return (req, res, next)=>{
        if(!roles.includes(req.user.role)){
            return next(new ErrorHandler(`Role(${req.user.role}) is not allowed to access this resource.`,403))
        }
        next()
    }
}