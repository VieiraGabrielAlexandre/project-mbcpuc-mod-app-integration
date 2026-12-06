const router=require('express').Router();
const c=require('../controllers/product');
const wrap=fn=>(req,res,next)=>Promise.resolve(fn(req,res)).catch(next);
router.get('/',(req,res)=>res.json({name:'Cloud Native App'}));
router.get('/health',(req,res)=>res.json({status:'ok'}));
router.get('/products',wrap(c.list));router.post('/products',wrap(c.create));
router.get('/products/:id',wrap(c.get));router.put('/products/:id',wrap(c.update));router.delete('/products/:id',wrap(c.remove));
module.exports=router;
