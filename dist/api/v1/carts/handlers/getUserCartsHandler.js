"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserCartsHandler = getUserCartsHandler;
const cart_controller_1 = require("../controllers/cart.controller");
const cart_model_1 = __importDefault(require("../models/cart.model"));
async function getUserCartsHandler(req, res, next) {
    try {
        const { userId } = req.params;
        const { page } = req.query;
        const cartCount = await cart_model_1.default.count({ col: "id" });
        const carts = await cart_controller_1.CartService.getUserCarts(userId, page);
        if (carts !== null) {
            res.status(200).json({ status: "success", data: { carts, cartCount }, message: "Favourites found" });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "No carts found" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message });
    }
}
