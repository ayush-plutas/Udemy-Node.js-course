const mongoose = require('mongoose')
const validator = require('validator')
const bcrypt=require('bcrypt')
const jwt= require('jsonwebtoken')
const crypto= require('crypto')

const userSchema= new mongoose.Schema({
    name:{
        type:String,
        required :[true, 'Please enter your name']
    },
    email:{
        type:String,
        required :[true, 'Please enter your email'],
        unique:true,
        validate :[validator.isEmail, 'Pelase enter valid email address']

    },
    role:{
        type:String,
        enum:{
            values: ['user', 'employer','admin'],
            message:'Please select correct role'
        },
        default : 'user'
    },
    password :{
        type: String,
        required :[true, 'Please enter your password'],
        minlength : [8,'your password must be at least 8 characters long'],
        select: false
    },
    createdAt:{
        type : Date,
        default : Date.now
    },
    resetPasswordToken:String,
    resetPasswordExpire: Date
});

//Encrypting password
userSchema.pre('save', async function(){
    if(!this.isModified('password')){
        return;
    }
    this.password=await bcrypt.hash(this.password,10)
})

//return jwt token
userSchema.methods.getJwtToken = function(){
    return jwt.sign({id: this._id}, process.env.JWT_SECRET,{
        expiresIn:process.env.JWT_EXPIRES_TIME
    })
}

userSchema.methods.comparePassword=async function(enteredPassword){
    return await bcrypt.compare(enteredPassword, this.password)
}

//generate password reset token
userSchema.methods.getResetPasswordToken= function(){
    //geenrate token
    const resetToken = crypto.randomBytes(20).toString('hex');
    //hash and set t resetPassword token
    this.resetPasswordToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex')

    // token expire time
    this.resetPasswordExpire = Date.now()+30*60*1000;

    return resetToken;
}


module.exports = mongoose.model('User', userSchema)