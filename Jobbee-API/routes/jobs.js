const express = require('express');
const router = express.Router()

//importing jobs conroller methods
const {getJobs, newJob, updateJob, deleteJob, getJob}= require('../controllers/jobs.controller')

router.get('/jobs', getJobs);
router.get('/job/:id', getJob)

router.post('/job/new', newJob);

router.put('/job/:id', updateJob)
router.delete('/job/delete/:id', deleteJob)
module.exports=router;