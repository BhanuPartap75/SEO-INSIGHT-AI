const express=require('express');
const { addKeyword, getKeywords, getKeyword, refreshKeyword, toggleTracking, deleteKeyword } = require('../controllers/rankController');
const auth = require('../middleware/auth');

const rankRouter=express.Router();

rankRouter.post('/add',auth,addKeyword);
rankRouter.get('/list',auth,getKeywords);
rankRouter.get('/:id',auth,getKeyword);
rankRouter.post('/:id/refresh',auth,refreshKeyword);
rankRouter.put('/:id/toggle',auth,toggleTracking);
rankRouter.delete('/:id',auth,deleteKeyword);

module.exports=rankRouter;