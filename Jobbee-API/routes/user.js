const express=require('express')
const router=express.Router();
const {getUserProfile, updatePassword, updateUser, deleteCurrentUser, appliedJobs, publishedJobs, getAllUsers, deleteUser}=require('../controllers/user.controller');
const {isAuthenticatedUser, authorizeRoles}= require('../middlewares/auth')

//user routes
router.get('/user',isAuthenticatedUser,getUserProfile)
router.get('/user/jobs/applied',isAuthenticatedUser,authorizeRoles('user'),appliedJobs)
router.put('/password/update',isAuthenticatedUser,updatePassword)
router.put('/user/update',isAuthenticatedUser, updateUser)
router.delete('/user/delete',isAuthenticatedUser,deleteCurrentUser)

//employer routes
router.get('/jobs/published',isAuthenticatedUser,authorizeRoles('employer'), publishedJobs)

//admin routes
router.get('/users',isAuthenticatedUser,authorizeRoles('admin'), getAllUsers)
router.delete('/user/:id/delete',isAuthenticatedUser,authorizeRoles('admin'), deleteUser)


module.exports=router;