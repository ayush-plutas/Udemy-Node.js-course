
const Job = require('../models/jobs.model')


//get all jobs
exports.getJobs = async (req, res, next)=>{

    const jobs = await Job.find()

  

    res.status(200).json({
        success : true,
        result : jobs.length,
        data : jobs,
    })
}


// create a new job => /api/v1/job/new
exports.newJob = async (req, res,next)=>{
    const job = await Job.create(req.body);
    console.log('create hit ', req.body)

    res.status(200).json({
        success : true,
        message : 'job created',
        data : job
    });
}