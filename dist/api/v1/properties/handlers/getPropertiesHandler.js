"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPropertiesHandler = getPropertiesHandler;
const property_controller_1 = require("../controllers/property.controller");
const property_model_1 = __importDefault(require("../models/property.model"));
async function getPropertiesHandler(req, res, next) {
    try {
        const { page } = req.query;
        const properties = await property_controller_1.PropertyController.getProperties(page);
        const propertyCount = await property_model_1.default.count({ col: "id" });
        if (properties !== null) {
            res.status(200).json({ status: "success", data: { properties, propertyCount }, message: "Property found" });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "No property found" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message });
    }
}
