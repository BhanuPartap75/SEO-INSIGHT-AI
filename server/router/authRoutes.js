const express=require('express');
const { register } = require('../controllers/registerController');
const { login } = require('../controllers/authController');
const auth = require('../middleware/auth');
const getUser = require('../controllers/getUserController');
const { logout } = require('../controllers/logoutController');
const { handleRefreshToken } = require('../controllers/refreshController');


const authRouter=express.Router();

authRouter.post('/register',register);
authRouter.post('/login',login);
authRouter.get('/refresh',handleRefreshToken);
authRouter.post('/logout',logout);
authRouter.get('/user',auth,getUser);

module.exports=authRouter;