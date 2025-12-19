"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserPropertiesHandler = getUserPropertiesHandler;
const property_controller_1 = require("../controllers/property.controller");
async function getUserPropertiesHandler(req, res, next) {
    try {
        const { page } = req.query;
        const { userId } = req.params;
        const properties = await property_controller_1.PropertyController.getUserProperties(userId, page);
        if (properties?.rows !== null) {
            res.status(200).json({ status: "success", data: { properties: properties?.rows, propertyCount: properties?.count }, message: "Property found" });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "No property found" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message });
    }
}
