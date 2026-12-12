const userModel = require('../models/auth.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const multerMiddleware = require('../middleware/multer.middleware');


async function registerUser(req,res){
    try{
 const {name,email,password,profilepic} = req.body;
 if(!name || !email || !password){
  return res.status(400).json({
    message:'All fields are required!'
  })
 }
 const isUserExist = await userModel.findOne({email});
 if(isUserExist){
    return res.status(400).json({
        message:"User already exists!"
    })
 }
 const hashPassword =await bcrypt.hash(password,10);
 const user =await userModel.create({
    name,
    email,
    password:hashPassword,
    profilepic
 })

 const token = jwt.sign({
    id:user._id
 },process.env.JWT_KEY,
{expiresIn:'7d'})

res.status(201).json({
    message:"User registered successfully!",
    user:{
        name:user.name,
        email:user.email,
        profilepic:user.profilepic
    },
    token
})
}
catch(err){
    console.error(err)
    return res.status(500).json({
        message:"Server issue"
    })
}
}


// LOGIN API
async function loginUser(req,res){
  try{
  const {email,password} = req.body;
  const user = await userModel.findOne({
    email,
  })
  if(!user){
    return res.status(401).json({
        message:"Unauthorized!"
    })
  }
  const isValidPassword = await bcrypt.compare(password,user.password);
  if(!isValidPassword){
    return res.status(401).json({
        message:"Unauthorized!"
    })
  }
  const token = jwt.sign({
    id:user._id,
  },process.env.JWT_KEY,{
    expiresIn:'7d'
  });

  res.status(200).json({
    message:'User LogedIn successfully!',
    user:{
        name:user.name,
        email:user.email
    },
    token
  })
}
catch(err){
  console.error(err);
  return res.status(500).json({
    message:"Server Error"
  })
}}
module.exports = {registerUser,loginUser};