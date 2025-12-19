"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchByLocationAndTypeHandler = searchByLocationAndTypeHandler;
const property_model_1 = __importDefault(require("../models/property.model"));
const searchFilterHelper_1 = require("../helpers/searchFilterHelper");
const constants_1 = require("../../../../constants/constants");
async function searchByLocationAndTypeHandler(req, res, next) {
    try {
        const { page, ...terms } = req.query;
        const { rows, count } = await property_model_1.default.findAndCountAll({});
        let plainRows = rows.map(row => row.get({ plain: true }));
        let _properties = (0, searchFilterHelper_1.searchFilterHelper)(terms, plainRows);
        // pagination
        let start = (parseInt(page) - 1) * constants_1.limit;
        let end = start + constants_1.limit;
        let properties = _properties.slice(start, end);
        if (properties !== null) {
            res.status(200).json({ status: "success", data: { properties, propertyCount: count }, message: "Property found" });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "No property found" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message });
    }
}
