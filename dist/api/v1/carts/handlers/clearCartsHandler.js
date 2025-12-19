"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clearCartsHandler = clearCartsHandler;
const cart_controller_1 = require("../controllers/cart.controller");
async function clearCartsHandler(req, res, next) {
    try {
        const { userId } = req.params;
        const cart = await cart_controller_1.CartService.clearCarts(userId);
        if (cart !== null || undefined) {
            res.status(200).json({ status: "success", data: { cart }, message: "Carts cleared" });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "No cart cleared" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error });
    }
}
