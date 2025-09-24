const express= require('express');
const router=express.router();
const Person = require('./../models/person');


router.post('/person',async (req,res)=>{
    try{
        const data=req.body;
        const newPerson= new Person(data);
        const response= await newPerson.save();

        console.log('data saved');
        res.status(200).json(response);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error:'Internal Server Error'});
    }
})

router.get('/person',async (req,res)=>{
    try{
        const data=await Person.find();
        console.log('data fatched');
        res.status(200).json(data);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error:'Internal server error'});
    }
})

router.get('/person/:workType',async(req,res)=>{
    try{
       const worktype= req.params.workType;
        if(worktype==='chef' || worktype=='manager' || worktype=='waiter'){
            const response=await Person.find({work:worktype});
            console.log('data fatched');
            res.status(200).json(data);
        }
        else{
            res.status(404).json({error:'Invalid work type'});
        }
    }
    catch(err){
        console.log(err);
        res.status(500).json({error:'Internal server error'});

    }
})


//comment added for git testing
module.exports=router;
