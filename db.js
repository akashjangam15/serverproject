const mongoose=require('mongoose');

//Define the MongoDB connection URL

const mongoURL='mongodb://localhost:27017/mydatabase';

mongoose.connect(mongoURL,{
    useNewUrlParser:true,
    useUnifiedTopology:true
})

const db= mongoose.connection;

db.on('connected',()=>{
    console.log("Mongodb connnected to server");
})

db.on('disconnected',()=>{
    console.log("Mongodb connnected error");
})

db.on('error',(err)=>{
    console.log("Mongodb connnected to server",err);
})

module.exports=db;
