const mongoose = require('mongoose');
const products_model = require('../Model/products.model');

exports.getProductById = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(404).render('product', { product: null });
        }
        const product = await products_model.getProductById(req.params.id);
        if (!product) {
            return res.status(404).render('product', { product: null });
        }
        res.render('product', { product: product });
    } catch (err) {
        console.error(err);
        next(err);
    }
};
