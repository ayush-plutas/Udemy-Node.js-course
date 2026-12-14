const mongoose = require("mongoose")

const connectDatabase = ()=> {mongoose.connect(process.env.DB_LOCAL_URI,{
    // useNewParser : true,
    // useUnifiedTopology:true,
}).then(con=>{
    console.log(`mongoDB Databse connected with host: ${con.connection.host}`);
    
})

};

module.exports = connectDatabase