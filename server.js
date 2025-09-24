const express=require('express');
const app=express();
const db=require('./db');
const bodyparser=require('body-parser');
app.use(bodyparser.json());
const menuitem = require('./models/menue');
const personRouts=require('./routs/person')

app.use('/person',personRouts)

app.get('/',function(req,res){
    res.send("Hellow World");

})


app.post('/menue',async (req,res)=>{
    try{
        const data=req.body;
        const newMenue=new menuitem(data);
        const response= await newMenue.save();
         console.log('data saved');
         res.status(200).json(response);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error:'Internal server issue'});
    }
})

app.get('/menue',async (req,res)=>{
    try{
        const data=await menuitem.find();
        console.log('data fatched');
        res.status(200).json(data);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error:'Internal server error'});
    }
})


app.listen(3000,()=>console.log("listning on port 3000"));