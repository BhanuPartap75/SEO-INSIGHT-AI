const mongoose =require('mongoose');
const userSchema= new mongoose.Schema({
  name:{type:String,required:true,trim:true},
  email:{type:String,required:true,unique:true,lowercase:true,trim:true},
  password:{type:String,required:true},
  plan:{type:String,enum:['free','pro'],default:'pro'},
  analysisCount:{type:Number,default:0},
  lastAnalysisDate:{type:String,default:null},
  refreshToken:{type:String,default:""}
},{timestamps:true})

const User=mongoose.model('User',userSchema);
module.exports= User;