const router= require('express').Router();
const productcontroler = require('../Controlers/productcontroler');
router.get('/product/:id', productcontroler.getProductById);

module.exports=router
