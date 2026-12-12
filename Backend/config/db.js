const mongoose = require('mongoose');

async function connectDB(){
    try{
      await mongoose.connect(process.env.MONGO_URI);
      console.log('Connected to HOMENEST DB');
    }
    catch(err){
        console.error("Connection Error:", err);
    }
}
module.exports = connectDB;