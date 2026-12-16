const express = require('express')
const {registerUser, loginUser}= require('../controllers/auth.controller')
const router= express.Router()


// register suer=> /api/v1/register
router.post('/register', registerUser)
router.post('/login',loginUser)

module.exports=router;