
const Job = require('../models/jobs.model')



exports.getJobs = (req, res, next)=>{
    res.status(200).json({
        success : true,
        // requested user: req.user,
        message: "This route will display all jobs in future"
    })
}


// create a new job => /api/v1/job/new
exports.newJob = async (req, res,next)=>{
    const job = await Job.create(req.body);

    res.status(200).json({
        success : true,
        message : 'job created',
        data : job
    });
}