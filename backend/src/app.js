const express=require('express');const cors=require('cors');const morgan=require('morgan');const config=require('./config');const logger=require('./utils/logger');
const app=express();app.use(express.json());app.use(cors({origin:config.origin}));app.use(morgan('combined',{stream:{write:msg=>logger.info(msg.trim())}}));app.use(require('./routers'));
app.use((req,res)=>res.status(404).json({error:'Rota não encontrada'}));
app.use((err,req,res,next)=>{if(res.headersSent)return next(err);if(err.name==='SequelizeValidationError'||err.status===400)return res.status(400).json({error:err.message});logger.error(err.message);res.status(500).json({error:'Erro interno'});});module.exports=app;
