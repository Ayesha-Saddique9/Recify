const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
   profilepic:{
    type:String,
    default:'https://www.pngmart.com/files/23/Profile-PNG-Photo.png'
   }
},{
    timestamps:true
   });

const userModel = mongoose.model('user',userSchema);

module.exports = userModel;