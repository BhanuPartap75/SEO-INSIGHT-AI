const express =require("express");
const auth = require("../middleware/auth");
const{ analyzeUrl, deleteAnalysis, getAnalyses, getAnalysis } =require("../controllers/analysisController");

const analysisRouter=express.Router();

analysisRouter.post('/analyze',auth,analyzeUrl);
analysisRouter.get('/list',auth,getAnalyses);
analysisRouter.get('/:id',auth,getAnalysis);
analysisRouter.delete('/:id',auth,deleteAnalysis);

module.exports=analysisRouter;