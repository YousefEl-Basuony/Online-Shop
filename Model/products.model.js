const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: String,
    image: String,
    price: Number,
    description: String,
    category: String
});

const Product = mongoose.model('Product', productSchema, 'Products');
// get all products
exports.getAllProducts = async () => {
    try {
        return await Product.find({});
    } catch (err) {
        throw err;
    }
};
// get products by category
exports.getProductsByCategory = async (category) => {
    try {
        return await Product.find({ category: category });
    } catch (err) {
        throw err;
    }
};
// get product by id
exports.getProductById = async (id) => {
    try {
        return await Product.findById(id);
    } catch (err) {
        throw err;
    }
};  
