"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isBookedHandler = isBookedHandler;
const booking_model_1 = __importDefault(require("../models/booking.model"));
async function isBookedHandler(req, res, next) {
    try {
        const { propertyId, userId } = req.params;
        const booking = await booking_model_1.default.findOne({ where: { PropertyId: propertyId, UserId: userId } });
        if (booking !== null) {
            res.status(200).json({ status: "success", data: { booking }, message: "Booking found" });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "No booking found" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error });
    }
}
