"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FavouriteService = void 0;
const constants_1 = require("../../../../constants/constants");
const user_model_1 = __importDefault(require("../../auth/models/user.model"));
const property_model_1 = __importDefault(require("../../properties/models/property.model"));
const favourite_model_1 = __importDefault(require("../models/favourite.model"));
class FavouriteService {
    constructor(cart) {
        this.cart = cart;
    }
    static async getFavourites(userId, page = 1) {
        try {
            const offset = (page - 1) * constants_1.limit;
            return await favourite_model_1.default.findAll({
                limit: constants_1.limit,
                offset,
                where: {
                    UserId: userId
                },
                include: [
                    {
                        model: property_model_1.default,
                        required: false
                    },
                    {
                        model: user_model_1.default,
                        attributes: ['username'],
                        required: false
                    }
                ]
            });
        }
        catch (error) {
            console.warn(error);
        }
    }
    static async getAllFavourites(page = 1) {
        try {
            const offset = (page - 1) * constants_1.limit;
            return await favourite_model_1.default.findAll({
                limit: constants_1.limit,
                offset,
                include: [
                    {
                        model: property_model_1.default,
                        required: false
                    },
                    {
                        model: user_model_1.default,
                        attributes: ['username'],
                        required: false
                    }
                ]
            });
        }
        catch (error) {
            console.warn(error);
        }
    }
    static async getUserFavourites(userId, page = 1) {
        try {
            const offset = (page - 1) * constants_1.limit;
            return await favourite_model_1.default.findAll({
                limit: constants_1.limit,
                offset,
                where: {
                    UserId: userId
                },
                include: [{
                        model: property_model_1.default,
                        required: false,
                        include: [
                            {
                                model: user_model_1.default,
                                attributes: ['username'],
                                required: false
                            }
                        ]
                    }]
            });
        }
        catch (error) {
            console.warn(error);
        }
    }
    static async getProviderUsersFavourites(userId, page = 1) {
        try {
            console.log(userId);
            const offset = (page - 1) * constants_1.limit;
            return await favourite_model_1.default.findAndCountAll({
                limit: constants_1.limit,
                offset,
                include: [{
                        model: property_model_1.default,
                        required: true,
                        where: {
                            UserId: userId
                        },
                        include: [
                            {
                                model: user_model_1.default,
                                attributes: ['username'],
                                required: false
                            }
                        ]
                    }]
            });
        }
        catch (error) {
            console.warn(error);
        }
    }
    async createFavourite() {
        try {
            return await favourite_model_1.default.create({ ...this.cart });
        }
        catch (error) {
            console.warn(error);
        }
    }
    static async createFavourites(carts) {
        try {
            return await favourite_model_1.default.bulkCreate([...carts]);
        }
        catch (error) {
            console.warn(error);
        }
    }
    static async removeFavourite(id, UserId) {
        try {
            return await favourite_model_1.default.destroy({ where: { id, UserId } });
        }
        catch (error) {
            console.warn(error);
        }
    }
    static async clearFavourites(UserId) {
        try {
            return await favourite_model_1.default.destroy({ where: { UserId } });
        }
        catch (error) {
            console.warn(error);
        }
    }
}
exports.FavouriteService = FavouriteService;
