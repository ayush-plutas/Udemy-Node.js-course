const express = require('express')
const dotenv = require('dotenv')
const app = express();
const errorMiddleware = require('./middlewares/errros')
const ErrorHandler = require('./utils/errorHandler')
app.set('query parser', 'extended')
const cookieparser = require('cookie-parser')
const fileUpload = require('express-fileupload')
const rateLimit = require('express-rate-limit')
const cors = require('cors');

// setting up config.env file variables
dotenv.config({ path: './.env' })

const connectDatabase = require('./config/database')


// handling uncaught error
// process.on('uncaughtException', err =>{
//     console.log((`Error :${err.message}`));
//     console.log('Shutting down due to uncaught exception');
//     process.exit(1);

// })


//connect database
connectDatabase();

app.use(express.json());
app.use(cookieparser())


// Allow requests specifically from your React frontend
const UI_REQUEST_URL=process.env.UI_URL
console.log('ui url is',UI_REQUEST_URL)
app.use(cors({
    origin: `${UI_REQUEST_URL}`, // Change to 3000 if using Create React App
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true // Required if you send cookies or authorization headers
}));

//handle file upload
app.use(fileUpload());

//rate limit for api
const limiter = rateLimit({
    windows: 10 * 60 * 1000, //10 min
    max: 100
})

app.use(limiter)


// creating own middleware
const middleware = (req, res, next) => {
    console.log("hello from middleware.");

    //setting up user globally
    req.user = 'Ayush sen';
    next();

}

//importing all routes
const jobs = require('./routes/jobs')
const auth = require('./routes/auth')
const user = require('./routes/user')


app.use('/api/v1', jobs)
app.use('/api/v1', auth)
app.use('/api/v1', user)

//health check route for backend server
app.use('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message :'Server is running' });
});

// handle wronge route error 
app.all('/{*splat}', (req, res, next) => {
    console.log("Wrong route hiting");
    console.log("you route hiting:", req.originalUrl);

    next(new ErrorHandler(`${req.originalUrl} route not found`, 404));
})

//middleware to handle errror
app.use(errorMiddleware)

const PORT = process.env.PORT;
const server = app.listen(PORT, () => {
    console.log(`server started on port ${PORT}`);

})

//handling unhandledRejection error
process.on('unhandledRejection', err => {
    console.log(`Error: ${err.message}`);
    console.log('Shutting down teh server due to handled promise rejection.');
    server.close(() => {
        process.exit(1);
    })

})

