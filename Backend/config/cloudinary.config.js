const cloudinary = require('cloudinary').v2;


console.log("CLOUD_NAME:", process.env.CLOUD_NAME);
console.log("KEY LENGTH:", process.env.CLOUD_API_KEY?.length);
console.log("SECRET LENGTH:", process.env.CLOUD_API_SECRET?.length);
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
});

module.exports = cloudinary;