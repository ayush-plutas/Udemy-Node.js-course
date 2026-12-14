const http = require('http')

const data = [
    {
        id : 1,
        name : "peter"
    },
    {
        id : 2,
        name : "john"
    },
    {
        id : 3,
        name : "chris"
    },
]

const server =http.createServer((req,res)=>{
    res.end(
        JSON.stringify({
            success : true,
            message : "data is sent",
            length : data.length ,
            data : data

        })
    )
})


server.listen(3000,()=>{
    console.log('server is started')
})