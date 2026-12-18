const express=require('express')
const router=express.Router();
const {getUserProfile, updatePassword, updateUser, deleteCurrentUser}=require('../controllers/user.controller');
const {isAuthenticatedUser}= require('../middlewares/auth')

router.get('/user',isAuthenticatedUser,getUserProfile)
router.put('/password/update',isAuthenticatedUser,updatePassword)
router.put('/user/update',isAuthenticatedUser, updateUser)
module.exports=router;
router.delete('/user/delete',isAuthenticatedUser,deleteCurrentUser)