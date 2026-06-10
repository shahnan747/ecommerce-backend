const Product = require("../models/product");

exports.createProduct = async (req, res) => {
    const product = await Product.create(req.body);

    res.status(201).json(product);
};

exports.getProducts = async (req, res, next) => {

    try {

        let query = {};

        if (req.query.name) {
            query.name = {
                $regex: req.query.name,
                $options: "i"
            };
        }

        if (req.query.category) {
            query.category = req.query.category;
        }

        let products = await Product.find(query);

        if (req.query.sort === "asc") {
            products.sort((a, b) => a.price - b.price);
        }

        if (req.query.sort === "desc") {
            products.sort((a, b) => b.price - a.price);
        }

        res.json(products);

    } catch (error) {

        next(error);

    }
};

exports.getProductById = async (req, res, next) => {
    const product = await Product.findById(req.params.id);

    if (!product) {

        const error = new Error("Product not found");
        error.statusCode = 404;

        return next(error);
    }

    res.json(product);
};

exports.updateProduct = async (req, res) => {

    const product = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(product);
};

exports.deleteProduct = async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);

    res.json({
        message: "Product Deleted"
    });
};