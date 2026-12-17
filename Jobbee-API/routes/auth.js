const express = require('express')
const {registerUser, loginUser, forgotPassword, resetPassword, logout}= require('../controllers/auth.controller')
const { isAuthenticatedUser } = require('../middlewares/auth')
const router= express.Router()


// register suer=> /api/v1/register
router.post('/register', registerUser)
router.post('/login',loginUser)
router.post('/password/forgot', forgotPassword)
router.put('/password/reset/:token',resetPassword)
router.get('/logout',isAuthenticatedUser,logout)

module.exports=router;