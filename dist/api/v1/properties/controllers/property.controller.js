"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PropertyController = void 0;
const property_model_1 = __importDefault(require("../models/property.model"));
const user_model_1 = __importDefault(require("../../auth/models/user.model"));
const constants_1 = require("../../../../constants/constants");
const review_model_1 = __importDefault(require("../../reviews/model/review.model"));
const profile_model_1 = __importDefault(require("../../profiles/models/profile.model"));
class PropertyController {
    constructor(data) {
        this.data = data;
    }
    ;
    async createProperty() {
        try {
            return await property_model_1.default.create({ ...this.data });
        }
        catch (error) {
            console.warn(error);
        }
    }
    ;
    async updateProperty(id) {
        try {
            return await property_model_1.default.update({ ...this.data }, { where: { id } });
        }
        catch (error) {
            console.warn(error);
        }
    }
    ;
    static async removeProperty(id) {
        try {
            return await property_model_1.default.destroy({ where: { id: id } });
        }
        catch (error) {
            console.warn(error);
        }
    }
    ;
    static async getProperties(page = 1) {
        try {
            const offset = (page - 1) * constants_1.limit;
            return await property_model_1.default.findAll({
                limit: constants_1.limit,
                offset,
                include: [{
                        model: user_model_1.default,
                        required: false,
                        attributes: ["id", "username", "role"]
                    },
                    {
                        model: review_model_1.default,
                        required: false
                    }
                ],
            });
        }
        catch (error) {
            console.warn(error);
        }
    }
    ;
    static async getUserProperties(userId, page = 1) {
        try {
            const offset = (page - 1) * constants_1.limit;
            return await property_model_1.default.findAndCountAll({
                limit: constants_1.limit,
                offset,
                where: {
                    UserId: userId
                },
                include: [{
                        model: user_model_1.default,
                        required: false,
                        attributes: ["id", "username", "role"],
                        include: [
                            {
                                model: profile_model_1.default,
                                required: false,
                            }
                        ]
                    },
                    {
                        model: review_model_1.default,
                        required: false
                    }
                ],
            });
        }
        catch (error) {
            console.warn(error);
        }
    }
    ;
    static async getProperty(id) {
        try {
            return await property_model_1.default.findOne({
                where: { id: id },
                include: [
                    {
                        model: user_model_1.default,
                        required: false,
                        attributes: ["id", "username", "role"],
                        include: [
                            {
                                model: profile_model_1.default,
                                required: false,
                                attributes: ['name']
                            }
                        ]
                    },
                    {
                        model: review_model_1.default,
                        required: false,
                        include: [
                            {
                                model: user_model_1.default,
                                required: false,
                                attributes: ['username'],
                                include: [
                                    {
                                        model: profile_model_1.default,
                                        required: false,
                                        attributes: ['name'],
                                    }
                                ]
                            }
                        ]
                    }
                ],
            });
        }
        catch (error) {
            console.warn(error);
        }
    }
    ;
}
exports.PropertyController = PropertyController;
