"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCartHandler = createCartHandler;
const cart_controller_1 = require("../controllers/cart.controller");
async function createCartHandler(req, res, next) {
    try {
        const data = req.body;
        const cartService = new cart_controller_1.CartService({ PropertyId: data.PropertyId, UserId: data.UserId });
        const cart = await cartService.createCart();
        if (cart !== null || undefined) {
            res.status(200).json({ status: "success", data: { cart }, message: "Property saved" });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "No property saved" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error });
    }
}
