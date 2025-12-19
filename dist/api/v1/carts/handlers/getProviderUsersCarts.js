"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProviderUsersCartsHandler = getProviderUsersCartsHandler;
const cart_controller_1 = require("../controllers/cart.controller");
async function getProviderUsersCartsHandler(req, res, next) {
    try {
        const { userId } = req.params;
        ;
        const { page } = req.query;
        const carts = await cart_controller_1.CartService.getProviderUsersCarts(userId, page);
        if (carts?.rows !== null) {
            res.status(200).json({ status: "success", data: { carts: carts?.rows, cartCount: carts?.count }, message: "Favourites found" });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "No carts found" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message });
    }
}
