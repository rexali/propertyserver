"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const config_1 = require("../../../../config");
const property_model_1 = __importDefault(require("../../properties/models/property.model"));
class Cart extends sequelize_1.Model {
}
// define model
Cart.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    }
}, { sequelize: config_1.sequelize, tableName: "Cart" });
Cart.belongsTo(property_model_1.default);
exports.default = Cart;
