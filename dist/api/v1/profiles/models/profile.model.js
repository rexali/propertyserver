"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const config_1 = require("../../../../config");
class Profile extends sequelize_1.Model {
}
// define model
Profile.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: sequelize_1.DataTypes.STRING
    },
    bio: {
        type: sequelize_1.DataTypes.STRING
    },
    certificates: {
        type: sequelize_1.DataTypes.STRING
    },
    UserId: {
        type: sequelize_1.DataTypes.INTEGER,
    },
    image: {
        type: sequelize_1.DataTypes.STRING
    },
    document: {
        type: sequelize_1.DataTypes.STRING
    },
    phone: {
        type: sequelize_1.DataTypes.STRING
    },
    dateOfBirth: {
        type: sequelize_1.DataTypes.DATE
    },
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
    },
    createdAt: sequelize_1.DataTypes.DATE,
    updatedAt: sequelize_1.DataTypes.DATE,
}, { sequelize: config_1.sequelize, tableName: "Profile" });
exports.default = Profile;
