"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeCartHandler = removeCartHandler;
const cart_controller_1 = require("../controllers/cart.controller");
async function removeCartHandler(req, res, next) {
    try {
        const { cartId, userId } = req.params;
        const cart = await cart_controller_1.CartService.removeCart(cartId, userId);
        if (cart !== null || undefined) {
            res.status(200).json({ status: "success", data: { cart }, message: "Cart removed " });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "No cart removed" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message });
    }
}
