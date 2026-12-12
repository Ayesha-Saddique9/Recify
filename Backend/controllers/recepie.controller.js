const recepieModel = require('../models/recepie.model');
const cloudinary = require('../config/cloudinary.config');
const storeUploadedFile = require('../middleware/multer.middleware');


async function createRecepie(req,res){
    try{
  const result = await cloudinary.uploader.upload(
        `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`,
      {
        resource_type: 'image',
        timeout: 120000
    }
    );

  const {title,category,description,ingredients,steps} = req.body;
  const recepie = await recepieModel.create({
    user:req.user.id,
    title,
    image:result.secure_url,
     category,
     description,
    ingredients,
    steps
  })

  res.status(201).json({
    message:"recepie created successfully!",
    recepie
  })
}
catch(err){
    console.error(err);
        console.log("ERROR MESSAGE:", err.message);
    console.log("HTTP CODE:", err.http_code);
    console.log("CLOUDINARY ERROR:", err.error);

    console.dir(err, { depth: 5 });
    res.status(500).json({
        message:'Internal Server Error'
    })
}
}

// GET ALL RECEPIES

async function getAllRecepies(req,res){
  try{
const recepies =await recepieModel.find();
if(recepies.length === 0){
  return res.status(404).json({
    message:"No recepies Found!"
  })
}
  res.status(200).json({
    message:"All recepies fetched successfully!",
    recepies
  })
}
catch(err){
  console.error(err);
   res.status(500).json({
        message:'Internal Server Error'
    })
}
}

// GET USER RECEPIES

async function getUserRecepies(req,res){
  try{
  const {id} = req.user;
  const recepies =await recepieModel.find({
    user:id
  });
  res.status(200).json({
    message:"User recepies fetched successfully!",
    recepies
  })
}
catch(err){
  console.error(err);
   res.status(500).json({
        message:'Internal Server Error'
    })
}
}

// GET SINGLE RECEPIE
async function getSingleRecepie(req,res){
  try{
  const {id} = req.params;
  const recepie = await recepieModel.findById(id);
  if(!recepie){
    return res.status(404).json({
      message:"Recepie not found!"
    })
  }
  res.status(200).json({
    message:"Recepie fetched successfully!",
    recepie
  })
  }
  catch(err){
    console.error(err);
    res.status(500).json({
      message:"Internal Server Error!"
    })
  }
}
// DELETE USER RECEPIE
async function deleteUserRecepies(req,res){
  try{
  const {id} = req.params; 
  const userId = req.user.id;
  const recepie = await recepieModel.findOneAndDelete({
    _id:id,
    user:userId
  });
  if(!recepie){
    return res.status(404).json({
      message:'No product found!',
    })
  }
  res.status(200).json({
    message:"Recepies delted successfully!"
  })
}
catch(err){
  console.error(err);
   res.status(500).json({
        message:'Internal Server Error'
    })
}
}

// UPDATE USER RECEPIE
async function updateUserRecepie(req,res){
  try{
const {title,category,description,ingredients,steps} = req.body;
const {id} = req.params;
const userId = req.user.id;
const recepie = await recepieModel.findOneAndUpdate({
  _id:id,
  user:userId
},{
  title,
  category,
  description,
  ingredients,
  steps
},
  { returnDocument: 'after' }
)

if(!recepie){
  return res.status(404).json({
    message:"No Recepie Found!"
  })
}
res.status(200).json({
  message:"Recepie Updated successfully!",
  recepie
})
  }
  catch(err){
  console.error(err);
   res.status(500).json({
        message:'Internal Server Error'
    })
}
}
module.exports = {createRecepie, getAllRecepies,getUserRecepies,getSingleRecepie,deleteUserRecepies,updateUserRecepie}