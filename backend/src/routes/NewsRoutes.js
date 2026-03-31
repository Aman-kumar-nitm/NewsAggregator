const express = require("express");

const NewsRouter = express.Router();

const  {getAllNews}=require('../controllers/ResponseController')
NewsRouter.get('/',getAllNews)
module.exports=NewsRouter;