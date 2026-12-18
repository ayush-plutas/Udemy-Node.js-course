const User = require('../models/user.model');
const catchAsyncErrors = require('../middlewares/catchAsyncErrors');
const ErrorHandler = require('../utils/errorHandler')
const sendToken = require('../utils/jwtToken')
const path = require('path');
const { log } = require('console');
const jobsModel = require('../models/jobs.model');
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

//show alljobs => /api

exports.appliedJobs=catchAsyncErrors(async(req,res,next)=>{

    const jobs= await jobsModel.find({'applicationApplied.id' : req.user.id}).select('+applicationApplied')

    res.status(200).json({
        success:true,
        result:jobs.length,
        data:jobs
    })
})

// show all jobs published by the employer
exports.publishedJobs=catchAsyncErrors(async(req,res,next)=>{
    console.log('hit the published jobs controller',req.user.id)
    // const id='6b237d099841a214b55288cd'
    const jobs = await jobsModel.find({'user' : req.user.id});
    console.log('published jobs', jobs)

    res.status(200).json({
        success: true,
        data:jobs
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


// Adding controller methods only accesible by the admin

//show all users to admin
exports.getAllUsers=catchAsyncErrors(async(req,res,next)=>{
    const users=await User.find({'role': 'user'})
    
    res.status(200).json({
        success:true,
        message:'All users found successfully',
        data:users
    })
})


//delete user by admin
exports.deleteUser=catchAsyncErrors(async(req,res,next)=>{
    const user= await User.findByIdAndDelete(req.params.id)

    if(!user){
        return next(new ErrorHandler(`User not found with id: ${req.params.id}`,404))
    }

    res.status(200).json({
        success: true,
        message: 'User deleted successfully',
        data:user
    })
})

