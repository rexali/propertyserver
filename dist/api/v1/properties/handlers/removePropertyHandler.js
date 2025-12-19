"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removePropertyHandler = removePropertyHandler;
const property_controller_1 = require("../controllers/property.controller");
async function removePropertyHandler(req, res, next) {
    try {
        const { id } = req.params;
        const property = await property_controller_1.PropertyController.removeProperty(id);
        if (property !== null) {
            res.status(200).json({ status: "success", data: { property }, message: "Hotel deleted" });
        }
        else {
            res.status(200).json({ status: "success", data: null, message: "No property deleted" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "failure", data: null, message: "Error: " + error });
    }
}
