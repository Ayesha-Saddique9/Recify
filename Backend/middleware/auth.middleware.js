const jwt = require('jsonwebtoken');

async function authenticateUser(req,res,next){
    const token = req.header('Authorization');
      if(!token){
        return res.status(401).json({
            message:'Unauthorized!'
        })
    }
    try{
    const decoded = jwt.verify(token,process.env.JWT_KEY);
    req.user = decoded;
    next();
    }
    catch(err){
        console.error(err);
        return res.status(401).json({
            message:"Unauthorized!"
        })
    }
}
module.exports = authenticateUser;