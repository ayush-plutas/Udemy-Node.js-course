const User= require('../models/user.model');
const catchAsyncErrors = require('../middlewares/catchAsyncErrors')
const ErrorHandler = require('../utils/errorHandler')
const sendToken = require('../utils/jwtToken')
const sendEmail = require('../utils/sendEmail')
const crypto = require('crypto')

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

// forgot password 

exports.forgotPassword= catchAsyncErrors(async (req,res,next)=>{
    const user = await User.findOne({email : req.body.email});

    // check user in email in db
    if(!user){
        return next(new ErrorHandler("No user found with this email",404))
    }

    const resetToken = user.getResetPasswordToken();
    await user.save({
        validateBeforeSave : false
    });

    //create reset password url
    const resetUrl  = `${req.protocol}://${req.get('host')}/api/v1/password/reset/${resetToken}\n\n if you have not request this, tehn please ignore that.`

    const message = `Your password reset link is as follow:\n\n${resetUrl}\n\n If you have not request this, then please ignore that.`

    try{
    await sendEmail({
        email :user.email,
        subject : 'Jobbee-API Password Recovery',
        message
    })

    res.status(200).json({
        success:true,
        message: `Email send success to :${user.email}`
    })
}catch(error){
    console.log('email not sent error:', error)
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire=undefined;

  await user.save({validateBefore : false});
  return next(new ErrorHandler("Email is not sent.", 500))
}

})

//reset password=>
    exports.resetPassword= catchAsyncErrors(async(req,res,next)=>{
        //hash
        const resetPasswordToken = crypto.createHash('sha256').update(req.params.token).digest('hex');

        const user= await User.findOne({
            resetPasswordToken,
            resetPasswordExpire: {$gt:Date.now()}
        });

        if(!user){
            return next(new ErrorHandler('Password Reset token is expired.',400))
        }

        user.password = req.body.password;
        user.resetPasswordToken=undefined;
        user.resetPasswordExpire=undefined;
        await user.save();

        sendToken(user,200,res)

    })

    //logout user
    exports.logout=catchAsyncErrors(async(req,res,next)=>{
        res.cookie('token','none',{
            expires:new Date(Date.now()),
            httpOnly : true
        });
        res.status(200).json({
            success:true,
            message :'Logged out successfully'
        })
    })