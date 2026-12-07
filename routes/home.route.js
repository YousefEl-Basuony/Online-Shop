const router= require('express').Router();
const path = require('path');

const homecontroler= require('../Controlers/home.controler')


router.get('/', homecontroler.gethome);


module.exports=router
