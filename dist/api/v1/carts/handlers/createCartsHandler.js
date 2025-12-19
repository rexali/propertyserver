"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCartsHandler = createCartsHandler;
const cart_controller_1 = require("../controllers/cart.controller");
async function createCartsHandler(req, res, next) {
    try {
        const { cartData } = req.body;
        const carts = await cart_controller_1.CartService.createCarts([...cartData]);
        if (carts !== null || undefined) {
            res.status(200).json({ status: "success", data: { carts }, message: "Properties created" });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "No property created" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error });
    }
}
