const mongoose=require('mongoose');

const menurItemSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    price:{
        type:Number,
        required:true,
    },
    taste:{
        type:String,
        enum:['sweet','spicy','sour'],
        required:true,
    },
    is_drink:{
        type:Boolean,
        default:false,
    }
})

const menuitem=mongoose.model('MenueItem',menurItemSchema);
module.exports=menuitem;