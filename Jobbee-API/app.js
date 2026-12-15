const express = require('express')
const dotenv = require('dotenv')
const app= express();

// setting up config.env file variables
dotenv.config({path :'./config/config.env'})

const connectDatabase = require('./config/database')

//connect database
connectDatabase();

app.use(express.json());

// creating own middleware
const middleware = (req , res, next)=>{
    console.log("hello from middleware.");

    //setting up user globally
    req.user='Ayush sen';
    next();
    
}

//importing all routes
const jobs = require('./routes/jobs')

app.use('/api/v1',jobs)

const PORT= process.env.PORT;
app.listen(PORT, ()=>{
    console.log(`server started on port ${PORT}`);
    
})