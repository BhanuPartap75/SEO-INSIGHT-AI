require('dotenv').config();
const express = require("express");
const cors=require('cors');
const cookieParser=require("cookie-parser");
const connectDB=require('./config/db.js');
const authRouter=require('./router/authRoutes.js');
const rankRouter = require('./router/rankRoutes.js');
const analysisRouter=require('./router/analysisRoutes.js');
const startRankTrackingCron = require('./cron/ranktrackingCron.js');
const PORT=process.env.PORT||5000;
const app=express();
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

connectDB();
app.get('/',(req,res)=>{
  res.send('server is running');
});
app.use("/api/auth",authRouter)
app.use("/api/rank",rankRouter)
app.use("/api/analysis",analysisRouter)

startRankTrackingCron();
app.listen(PORT,()=>console.log(`server is running on port ${PORT}`))