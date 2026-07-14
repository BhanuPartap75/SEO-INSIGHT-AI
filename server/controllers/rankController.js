const KeywordTracking = require("../models/keywordTracking");
const keywordTracking = require("../services/keywordTrackingService");


// add keyword to track
const addKeyword= async(req,res)=>{
   try{
     const {keyword,url}=req.body;
     if(!keyword||!url)return res.status(400).json({
      success:false,
      message:"keyword and Url are required"
     })
     let domain;
     try{
       const urlobj=new URL(url.startsWith("http")?url:`https://${url}`);

       domain=urlobj.hostname.replace('www.',"");
     }catch(err){
       return res.status(400).json({
         success:false,
         message:"Invalid URL format"
       })
     }
   const existing= await KeywordTracking.findOne({userId:req.userId,keyword:keyword.toLowerCase().trim(),domain:domain});
   //checking existing keyword
   if(existing)return res.status(400).json({
      success:false,
      message:"Already tracking this keyword for this domain"
     })
   // creating entry

   const tracking=await KeywordTracking.create({
    userId:req.userId,
    keyword:keyword.toLowerCase().trim(),
    url:url.startsWith('http')?url:`https://${url}`,
    domain,
    status:"checking"
   })
   
   res.status(201).json({
    success:true,
    message:"keyword tracking started",
    tracking
   })
   keywordTracking(tracking);

   }catch(err){
      console.error("Add keyword err:" , err.message);
      if(err.code===11000) return res.status(400).json({
        success:false,
        message:"Already tracking this keyword"
      })
      res.status(500).json({
        success:false,
        message : "Server error"
      })
   }
}

//get all tracked keyword for the user

const getKeywords=async(req,res)=>{
    try{
      const keywords=await KeywordTracking.find({userId:req.userId}).sort({createdAt:-1}).select("-rankHistory");
      res.json({success:true,keywords});
    }catch(err){
      console.error("Get keywords error:",err.message);
      res.status(500).json({
        success:false,
        message: "server error"
      })
    }
}
//Get single keyword with full history
const getKeyword=async(req,res)=>{
      try{
      const tracking=await KeywordTracking.findOne({_id:req.params.id,userId:req.userId})
      if(!tracking)return res.status(404).json({
        success:false,
        message:"keyword tracking not found"
      })
      res.json({success:true,tracking});
    }catch(err){
      console.error("Get keyword error:",err.message);
      res.status(500).json({
        success:false,
        message: "server error"
      })
    }
}

//manually refresh the keyword ranking
 const refreshKeyword=async(req,res)=>{
        try{
      const tracking=await KeywordTracking.findOne({_id:req.params.id,userId:req.userId})
      if(!tracking)return res.status(404).json({
        success:false,
        message:"keyword tracking not found"
      })
      tracking.status="checking";
      await tracking.save()
      res.json({success:true,message:"Rank check started"});
      keywordTracking(tracking);
    }catch(err){
      console.error("Refresh keyword error:",err.message);
      res.status(500).json({
        success:false,
        message: "server error"
      })
    }
 }

 //delete keyword tracking
 const deleteKeyword=async(req,res)=>{
         try{
      const tracking=await KeywordTracking.findOneAndDelete({_id:req.params.id,userId:req.userId})
      if(!tracking)return res.status(404).json({
        success:false,
        message:"keyword tracking not found"
      })
  
      res.json({
        success:true,
        message:"keyword tracking deleted"
      })
    
     
    }catch(err){
      console.error("Delete keyword error:",err.message);
      res.status(500).json({
        success:false,
        message: "server error"
      })
    }
 }
//toggle tracking active/inactive
 const toggleTracking=async(req,res)=>{
           try{
      const tracking=await KeywordTracking.findOne({_id:req.params.id,userId:req.userId})
      if(!tracking)return res.status(404).json({
        success:false,
        message:"keyword tracking not found"
      })
       tracking.active=!tracking.active;
       await tracking.save();
      res.json({
        success:true,
        tracking
      })
    
     
    }catch(err){
      console.error("Toggle Tracking error:",err.message);
      res.status(500).json({
        success:false,
        message: "server error"
      })
    }
 }

module.exports={addKeyword,getKeywords,getKeyword,refreshKeyword,deleteKeyword,toggleTracking}