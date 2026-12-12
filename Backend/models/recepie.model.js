const mongoose = require('mongoose');

const recepieSchema = new mongoose.Schema({
   user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"user",
    required:true
   },
   title:{
    type:String,
    required:true
   },
   image:{
    type:String,
    required:true
   },
      category:{
    type:String,
    required:true
   },
   description:{
     type:String,
    required:true 
   },
   ingredients:{
    type:String,
    required:true
   },
   steps:{
    type:String,
    required:true
   }
})

const recepieModel = mongoose.model('Recepie',recepieSchema);
module.exports = recepieModel;