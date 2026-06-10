const { type } = require("express/lib/response");
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },

    products: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "product"
    }],

    totalPrice: Number,

    status: {
        type: String,
        default: "Pending"
    }
},

    { timestamps: true }

);

module.exports = mongoose.model("order", orderSchema);