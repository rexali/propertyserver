"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewController = void 0;
const user_model_1 = __importDefault(require("../../auth/models/user.model"));
const profile_model_1 = __importDefault(require("../../profiles/models/profile.model"));
const property_model_1 = __importDefault(require("../../properties/models/property.model"));
const review_model_1 = __importDefault(require("../model/review.model"));
class ReviewController {
    constructor(data) {
        this.data = data;
    }
    static async getReview(id) {
        try {
            return await review_model_1.default.findOne({
                where: {
                    id: id
                }
            });
        }
        catch (error) {
            console.warn(error);
        }
    }
    static async getReviews(page = 1) {
        const limit = 10;
        const offset = (page - 1) * limit;
        try {
            return await review_model_1.default.findAll({
                limit,
                offset,
                include: [
                    {
                        model: user_model_1.default,
                        attributes: ['username'],
                        required: false,
                        include: [
                            {
                                model: profile_model_1.default,
                                attributes: ['name'],
                                required: false
                            }
                        ]
                    }
                ]
            });
        }
        catch (error) {
            console.warn(error);
        }
    }
    static async getUserReviews(userId, page = 1) {
        const limit = 10;
        const offset = (page - 1);
        console.log('page 2', page);
        try {
            return await review_model_1.default.findAndCountAll({
                limit,
                offset,
                include: [
                    {
                        model: property_model_1.default,
                        required: true,
                        where: {
                            UserId: userId
                        }
                    },
                    {
                        model: user_model_1.default,
                        attributes: ['username'],
                        required: false,
                        include: [
                            {
                                model: profile_model_1.default,
                                attributes: ['name'],
                                required: false
                            }
                        ]
                    }
                ]
            });
        }
        catch (error) {
            console.warn(error);
        }
    }
    async createReview() {
        try {
            return await review_model_1.default.create({ ...this.data });
        }
        catch (error) {
            console.warn(error);
        }
    }
    async updateReview() {
        try {
            return await review_model_1.default.update({ ...this.data }, { where: { id: this.data.id } });
        }
        catch (error) {
            console.warn(error);
        }
    }
    static async removeReview(id) {
        try {
            return await review_model_1.default.destroy({ where: { id: id } });
        }
        catch (error) {
            console.warn(error);
        }
    }
}
exports.ReviewController = ReviewController;
