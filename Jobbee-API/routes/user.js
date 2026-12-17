const express=require('express')
const router=express.Router();
const {getUserProfile, updatePassword, updateUser}=require('../controllers/user.controller');
const {isAuthenticatedUser}= require('../middlewares/auth')

router.get('/user',isAuthenticatedUser,getUserProfile)
router.put('/password/update',isAuthenticatedUser,updatePassword)
router.post('/user/update',updateUser)
module.exports=router;