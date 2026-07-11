const User = require("../models/user");

const getUser=async(req,res)=>{
  try{
    const user= await User.findById(req.userId).select("-password -refreshToken");
    if(!user){
      return res.status(400).json({
        success:false,
        message:'User not found'
      })
    }
    return res.status(200).json({
       success:true,
       user
    })

  }catch(err){
     console.error('Get user error', err.message);
    res.status(500).json({
      success:false,
      message:'Internal server error'
    })
  } 
}

module.exports= getUser