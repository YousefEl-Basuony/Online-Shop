const products_model = require('../Model/products.model');



exports.gethome = (req, res, next) => {
    let category = req.query.category;

    if (category && category !== 'all') {
        products_model.getProductsByCategory(category)
            .then(products => {
                res.render('index', {
                    products: products,
                    queryCategory: category
                });
            })
            .catch(err => {
                console.error(err);
                next(err);
            });
    } else {
        products_model.getAllProducts()
            .then(products => {
                res.render('index', {
                    products: products,
                    queryCategory: 'all'
                });
            })
            .catch(err => {
                console.error(err);
                next(err);
            });
    }
};