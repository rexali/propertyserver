"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isExistingCartHandler = isExistingCartHandler;
const cart_model_1 = __importDefault(require("../models/cart.model"));
async function isExistingCartHandler(req, res, next) {
    try {
        const { propertyId, userId } = req.params;
        const cart = await cart_model_1.default.findOne({ where: { PropertyId: propertyId, UserId: userId } });
        if (cart !== null) {
            res.status(200).json({ status: "success", data: { cart }, message: "Cart found" });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "No cart found" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error });
    }
}
