const express = require('express')
const {registerUser, loginUser, forgotPassword, resetPassword}= require('../controllers/auth.controller')
const router= express.Router()


// register suer=> /api/v1/register
router.post('/register', registerUser)
router.post('/login',loginUser)
router.post('/password/forgot', forgotPassword)
router.put('/password/reset/:token',resetPassword)


module.exports=router;