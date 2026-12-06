const {Product} = require('../models');
const fields = ['name','price','category','count','rating'];
function payload(body) {return Object.fromEntries(fields.filter(k => Object.hasOwn(body,k)).map(k=>[k,body[k]]));}
async function find(req,res){const product=await Product.findByPk(req.params.id); if(!product) res.status(404).json({error:'Produto não encontrado'}); return product;}
exports.list=async(req,res)=>res.json(await Product.findAll({order:[['id','ASC']]}));
exports.get=async(req,res)=>{const p=await find(req,res);if(p)res.json(p);};
exports.create=async(req,res)=>res.status(201).json(await Product.create(payload(req.body)));
exports.update=async(req,res)=>{const p=await find(req,res);if(p)res.json(await p.update(payload(req.body)));};
exports.remove=async(req,res)=>{const p=await find(req,res);if(p){await p.destroy();res.sendStatus(204);}};
