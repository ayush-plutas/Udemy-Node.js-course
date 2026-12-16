const User= require('../models/user.model');
const catchAsyncErrors = require('../middlewares/catchAsyncErrors')
const ErrorHandler = require('../utils/errorHandler')
const sendToken = require('../utils/jwtToken')
// Register a new user=> /api/v1/register
exports.registerUser = catchAsyncErrors( async (req, res, next)=>{
    const {name, email, password, role}= req.body;

    const user= await User.create({
        name,
        email,
        password,
        role
    });

     sendToken(user, 200,res)
});

//login user 
exports.loginUser = catchAsyncErrors( async(req,res,next)=>{
    const {email,password} = req.body;
    if(!email || !password){
        return next(new ErrorHandler('Please enter email & password', 400))
    }
    // find user in db
    const user= await User.findOne({email}).select('+password');

    if(!user){
        return next(new ErrorHandler('Invalid email or password'))
    }
    //check if password is correct
    const isPasswordMatched = await user.comparePassword(password);
    if(!isPasswordMatched){
        return next(new ErrorHandler('invalid email & password', 400))
    }


    sendToken(user, 200,res)

})