const User = require('../models/user.model');
const catchAsyncErrors = require('../middlewares/catchAsyncErrors');
const ErrorHandler = require('../utils/errorHandler')
const sendToken = require('../utils/jwtToken')
const path = require('path');
const { log } = require('console');
//get current user profile

exports.getUserProfile = catchAsyncErrors(async (req, res, next) => {
    const user = await User.findById(req.user.id);

    res.status(200).json({
        success: true,
        data: user
    })
});

//update current user password
exports.updatePassword = catchAsyncErrors(async (req, res, next) => {
    const user = await User.findById(req.user.id).select('+password');
    console.log("user:", user);


    //check previous user password 
    const isMatched = await user.comparePassword(req.body.currentPassword)
    if (!isMatched) {
        return next(new ErrorHandler('Password is incorrect', 401))
    }

    user.password = req.body.newPassword;
    await user.save();

    sendToken(user, 200, res)
});

//update user data
exports.updateUser = catchAsyncErrors(async (req, res, next) => {
    const newUserData = {
        name: req.body.name,
        email: req.body.email
    }
    console.log('user id for udpaet teh profile :', req.user)
    const user = await User.findByIdAndUpdate(req.user.id, newUserData, {
        new: true,
        runValidators: true
    })
    console.log("user update is:", user)

    res.status(200).json({
        success: true,
        data: user
    })

})

// delete the user  current loged in
exports.deleteCurrentUser = catchAsyncErrors(async (req, res, next) => {
    const user = await User.findByIdAndDelete(req.user.id);

    res.cookie('token', 'noone', {
        expires: new Date(Date.now()),
        httpOnly: true
    });
    res.status(200).json({
        success: true,
        message: 'User deleted successfully',
        data: user
    })
});

