const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();

const homerouter= require('./routes/home.route')
const productrouter= require('./routes/products.route')

const DB_Url = 'mongodb://localhost:27017/OnlineShop';

 app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use(express.static(path.join(__dirname, 'assets')));

app.use('/images', express.static(path.join(__dirname, 'images')));
app.use(express.static(path.join(__dirname, 'images')));

 app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


 mongoose.connect(DB_Url)
 .then(()=>{
    console.log('MongoDB connected successfully');
    app.listen(3000,()=>{
        console.log('Server is running on port 3000');
    });
  }).catch(err => {
    console.error('MongoDB connection error:', err);
});

app.use('/', homerouter);
app.use('/', productrouter);
