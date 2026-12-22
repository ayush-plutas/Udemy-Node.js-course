
const Job = require('../models/jobs.model')
const ErrorHandler = require('../utils/errorHandler')
const catchAsyncErrors= require('../middlewares/catchAsyncErrors')
const APIFilters = require('../utils/apiFilters');
const path = require('path');
const fs = require('fs');

//get all jobs
exports.getJobs = catchAsyncErrors( async (req, res, next)=>{
    
    const apiFilters = new APIFilters(Job.find(), req.query)
    .filter()
    .limitFields()
    .pagination()
    // console.log('controller query job',Job.find());
    // console.log('req.query from controller', req.query);
    
    
    const jobs = await apiFilters.query


  

    res.status(200).json({
        success : true,
        result : jobs.length,
        data : jobs,
    })
})




// create a new job => /api/v1/job/new
exports.newJob = catchAsyncErrors( async (req, res,next)=>{

    //addming user to body
    req.body.user=req.user.id;


    const job = await Job.create(req.body);
    console.log('create hit ', req.body)

    res.status(200).json({
        success : true,
        message : 'job created',
        data : job
    });
})

// get a single job with id
exports.getJob = catchAsyncErrors( async (req,res,next)=>{
 const job = await Job.findById(req.params.id);
 if(!job){
        return res.status(404).json({
            success : false,
            message : "Job not found"
        });
    }
    res.status(200).json({
        success : true,
        data : job,
        message : "Job found success"
    })
})

// updade a job => /api/v1/job/:id
exports.updateJob= catchAsyncErrors( async (req, res , next)=>{

    let job= await Job.findById(req.params.id);
   
    if(!job){
        // return res.status(404).json({
        //     success : false,
        //     message : "Job not found"
        // });
        return next(new ErrorHandler('Job not found', 404))
    }

    //check if teh user is owner
    if(job.user.toString()!==req.user.id && req.user.role !=='admin' ){
        return next(new ErrorHandler(`User ${req.user.role} is not allowed to update this job`,400))
    }

    job = await Job.findByIdAndUpdate(req.params.id, req.body,{
        new  :true,
        runValidators : true,

    })

    res.status(200).json({
        success: true,
        message : 'Job is updated',
        data: job
    })

})


// delete a job => /api/v1/job/delete/:id
exports.deleteJob = catchAsyncErrors( async (req,res,next)=>{
    let job = await Job.findById(req.params.id)

    if(!job){
        return res.status(404).json({
            success : false,
            message : "Job not found"
        });
    }

    //check if teh user is owner
    if(job.user.toString()!==req.user.id && req.user.role !=='admin' ){
        return next(new ErrorHandler(`User ${req.user.role} is not allowed to update this job`,400))
    }

    
    job = await Job.findByIdAndDelete(req.params.id);

    res.status(200).json({
        success : true,
        message : "Job is deleted."
    });


})

// apply to job using resume
exports.applyJob = catchAsyncErrors(async (req, res, next) => {
    let job = await Job.findById(req.params.id).select('+applicationApplied')
    console.log('job for apply:',job)
    if (!job) {
        return next(new ErrorHandler('Job not found', 404))
    }
    //check if job  last date has been passed or not
    if (job.lastDate < new Date(Date.now())) {
        return next(new ErrorHandler('Job is expired now.', 400))
    }

    //check the user has applied  before
     for(let i =0;i<job.applicationApplied.length;i++){
        if(job.applicationApplied[i].id===req.user.id){
            return next(new ErrorHandler('You have alredy applied for this job', 400))
        }
     }

    //check the files
    if (!req.files) {
        return next(new ErrorHandler('Please select file', 400))
    }
    const file = req.files.file

    //check file type
    const supportedFiles = /.docs|.pdf/
    if (!supportedFiles.test(path.extname(file.name))) {
        return next(new ErrorHandler('Please upload document file.', 400))
    }
    //check teh size of the file
    if (file.size > process.env.MAX_FILE_SIZE) {
        return next(new ErrorHandler('Please upload file less than 2MB', 400))
    }


    //renameing resume
    file.name = `${req.user.name.replace(' ', '_')}_${job._id}${path.parse(file.name).ext}`
    console.log('req user name:',req.user)

    file.mv(`${process.env.UPLOAD_PATH}/${file.name}`, async err => {
        if (err) {
            console.log(err);
            return  next(new ErrorHandler('Resume upload error', 500))
        }

        await Job.findByIdAndUpdate(req.params.id, {
            $push: {
                applicationApplied: {
                    id: req.user.id,
                    resume: file.name
                }
            }
        }, {
            new: true,
            runValidator: true
        });
        res.status(200).json({
            success: true,
            message: 'Resume upload success',
            data: file.name
        })
    })
})
