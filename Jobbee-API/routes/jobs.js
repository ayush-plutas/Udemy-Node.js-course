const express = require('express');
const router = express.Router()

//importing jobs conroller methods
const {getJobs, newJob}= require('../controllers/jobs.controller')

router.get('/jobs', getJobs);

router.post('/jobs/new', newJob);

module.exports=router;