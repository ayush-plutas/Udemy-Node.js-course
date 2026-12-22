const mongoose = require('mongoose')
const validator = require('validator')
const slugify = require('slugify')

const jobSchema = new mongoose.Schema({
    title:{
        type: String,
        required :[true, 'Please enter Job title.'],
        maxlength :[100,'Job title can not exceed 100 character']
    },
    slug : String,
    description :{
        type : String,
        required: [true, 'Please enter Job title.'],
        maxlength :[100,'Job title can not exceed 100 character']
    },
    email:{
        type:String,
        reuired:true,
        validate :[validator.isEmail, 'please add a valid email address'],
    },
    address :{
        type : String,
        required :  [true, 'Please add an address.'],

    },
    company:{
        type: String,
        required :[true, 'Please add Company name.'],

    },
    industry :{
        type : [String],
        required : [true , 'Please enter industry for this job.'],
        enum :{
            values :[
                "Business",
                "Information Technology",
                "Banking",
                "Telecommunication",
                "others"
            ],
            message : 'Please select correct option for industry'
        }
    },
    jobType :{
     type : String,
     required : [true, 'Please enter job type.'],
     enum :{
            values :[
                'Permanent',
                "Temporary",
                "Internship"
            ],
            message : 'Please select correct option for job type'
        }
    },
    minEducation :{
        type : String,
        required : [true, 'Please enter minimum education for this job.'],
        enum:{
            values :[
                'Bachelors',
                'Masters',
                'Phd'
            ],
            message : 'Please select correct options for education'
        }
    },
    position :{
        type : Number,
        default :1
    },
    experience :{
        type : String,
        required : [true, 'Please enter experience required for this job.'],
        enum :{
            values :[
                'No Experience',
                '1 year - 2 years',
                '2 year - 5 years',
                '5 year+'
            ],
            message : 'please select correct option for experience'
        },
    },
    salary :{
        type : Number,
        reuired : [true, 'Please enter expected salary for this job.']
    },
    postingDate :{
        type : Date ,
        default: Date.now
    },
    lastDate :{
        type :Date,
        default : new Date().setDate(new Date().getDate()+7)
    },
     applicationApplied :{
        type : [Object],
        select : false,
     },
     user:{
        type: mongoose.Schema.ObjectId,
        ref :'User',
        required : true
     }
    
});

// // creating slug 
// jobSchema.pre('save', function(next){
//     this.slug= slugify(this.tittle,{lower: true})
//     next()
// })

module.exports = mongoose.model('Jobs', jobSchema)