let event= require('events')

let eventEmitter = new event.EventEmitter();

eventEmitter.on('connection',()=>{
    console.log('Connection successfull')
})

eventEmitter.emit('connection')