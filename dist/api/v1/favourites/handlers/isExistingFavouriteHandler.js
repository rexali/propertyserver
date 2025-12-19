"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isExistingFavouriteHandler = isExistingFavouriteHandler;
const favourite_model_1 = __importDefault(require("../models/favourite.model"));
async function isExistingFavouriteHandler(req, res, next) {
    try {
        const { propertyId, userId } = req.params;
        const favourite = await favourite_model_1.default.findOne({ where: { PropertyId: propertyId, UserId: userId } });
        if (favourite !== null) {
            res.status(200).json({ status: "success", data: { favourite }, message: "Favourite found" });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "No favourite found" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error });
    }
}
