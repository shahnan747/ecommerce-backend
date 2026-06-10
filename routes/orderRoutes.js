const express = require("express");

const router = express.Router();

const {
    createOrder,
    getOrders
} = require("../controllers/orderController");

const {
    protect,
    authorize
} = require("../middleware/authMiddleware");

// User places an order
router.post(
    "/",
    protect,
    authorize("user", "admin"),
    createOrder
);

// Admin can view all orders
router.get(
    "/",
    protect,
    authorize("admin"),
    getOrders
);

module.exports = router; 