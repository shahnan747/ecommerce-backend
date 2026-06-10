const Order = require("../models/order");

exports.createOrder = async(req,res) => {

    const order = await Order.create(req.body);

    res.status(201).json(order);
};

exports.getOrders = async (req,res) => {
    const orders = await Order.find()
        .populate("user")
        .populate("products");

    res.json(orders);
};