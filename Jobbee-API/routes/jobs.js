const express = require('express');
const router = express.Router()

//importing jobs conroller methods
const {getJobs, newJob, updateJob, deleteJob, getJob, applyJob}= require('../controllers/jobs.controller')
//middleware to authenticated teh user
const {isAuthenticatedUser, authorizeRoles} = require('../middlewares/auth')

router.get('/jobs',isAuthenticatedUser,authorizeRoles('employer', 'admin','user'), getJobs);
router.get('/job/:id',isAuthenticatedUser,authorizeRoles('employer', 'admin'), getJob)

router.post('/job/new', isAuthenticatedUser, authorizeRoles('employer', 'admin'), newJob);

router.put('/job/:id', isAuthenticatedUser,authorizeRoles('employer', 'admin'), updateJob)
router.delete('/job/delete/:id', isAuthenticatedUser,authorizeRoles('employer', 'admin'), deleteJob)
module.exports=router;
router.put('/job/:id/apply', isAuthenticatedUser,authorizeRoles('user'), applyJob)