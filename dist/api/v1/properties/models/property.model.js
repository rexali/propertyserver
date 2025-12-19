"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const config_1 = require("../../../../config");
const message_model_1 = __importDefault(require("../../messages/models/message.model"));
const review_model_1 = __importDefault(require("../../reviews/model/review.model"));
const booking_model_1 = __importDefault(require("../../bookings/models/booking.model"));
class Property extends sequelize_1.Model {
}
// define model SKU-1762540050970-623445935
Property.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        type: sequelize_1.DataTypes.STRING
    },
    sku: {
        type: sequelize_1.DataTypes.STRING,
        defaultValue: "SKU-" + Date.now() + '-' + Math.round(Math.random() * 1E9)
    },
    price: {
        type: sequelize_1.DataTypes.INTEGER
    },
    location: {
        type: sequelize_1.DataTypes.STRING
    },
    bathrooms: {
        type: sequelize_1.DataTypes.INTEGER
    },
    bedrooms: {
        type: sequelize_1.DataTypes.INTEGER
    },
    area: {
        type: sequelize_1.DataTypes.INTEGER
    },
    type: {
        type: sequelize_1.DataTypes.STRING
    },
    status: {
        type: sequelize_1.DataTypes.STRING
    },
    images: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.STRING)
    },
    description: {
        type: sequelize_1.DataTypes.TEXT
    },
    amenities: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.STRING)
    },
    agent: {
        type: sequelize_1.DataTypes.JSON,
    },
    isFeatured: {
        type: sequelize_1.DataTypes.BOOLEAN
    },
    availability: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false
    },
    isSponsored: {
        type: sequelize_1.DataTypes.BOOLEAN
    },
    coordinates: {
        type: sequelize_1.DataTypes.JSON,
    },
    createdAt: sequelize_1.DataTypes.DATE,
    updatedAt: sequelize_1.DataTypes.DATE,
    address: {
        type: sequelize_1.DataTypes.STRING
    },
    localGovt: {
        type: sequelize_1.DataTypes.STRING
    },
    state: {
        type: sequelize_1.DataTypes.STRING
    },
    country: {
        type: sequelize_1.DataTypes.STRING
    }
}, { sequelize: config_1.sequelize, tableName: "Property" });
Property.hasMany(message_model_1.default);
message_model_1.default.belongsTo(Property);
Property.hasMany(review_model_1.default);
review_model_1.default.belongsTo(Property);
Property.hasMany(booking_model_1.default);
booking_model_1.default.belongsTo(Property);
exports.default = Property;
