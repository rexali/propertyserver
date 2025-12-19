"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const config_1 = require("../../../../config");
const federation_model_1 = __importDefault(require("./federation.model"));
const review_model_1 = __importDefault(require("../../reviews/model/review.model"));
const property_model_1 = __importDefault(require("../../properties/models/property.model"));
const message_model_1 = __importDefault(require("../../messages/models/message.model"));
const notification_model_1 = __importDefault(require("../../notifications/models/notification.model"));
const booking_model_1 = __importDefault(require("../../bookings/models/booking.model"));
const profile_model_1 = __importDefault(require("../../profiles/models/profile.model"));
const cart_model_1 = __importDefault(require("../../carts/models/cart.model"));
class User extends sequelize_1.Model {
}
;
User.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    username: {
        type: sequelize_1.DataTypes.STRING,
        unique: true
    },
    password: {
        type: sequelize_1.DataTypes.STRING
    },
    role: {
        type: sequelize_1.DataTypes.STRING
    },
    permission: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.STRING),
        defaultValue: ["read", "write"],
    },
    status: {
        type: sequelize_1.DataTypes.ENUM("yes", "no"),
        defaultValue: 'no'
    },
    code: {
        type: sequelize_1.DataTypes.STRING
    },
    createdAt: sequelize_1.DataTypes.DATE,
    updatedAt: sequelize_1.DataTypes.DATE
}, {
    sequelize: config_1.sequelize,
    tableName: "User"
});
User.hasMany(federation_model_1.default);
federation_model_1.default.belongsTo(User);
User.hasMany(property_model_1.default);
property_model_1.default.belongsTo(User);
User.hasMany(review_model_1.default);
review_model_1.default.belongsTo(User);
User.hasMany(message_model_1.default);
message_model_1.default.belongsTo(User);
User.hasMany(notification_model_1.default);
notification_model_1.default.belongsTo(User);
User.hasMany(booking_model_1.default);
booking_model_1.default.belongsTo(User);
User.hasOne(profile_model_1.default);
profile_model_1.default.belongsTo(User);
User.hasOne(cart_model_1.default);
cart_model_1.default.belongsTo(User);
exports.default = User;
