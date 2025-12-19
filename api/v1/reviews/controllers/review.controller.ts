import { limit } from "../../../../constants/constants";
import User from "../../auth/models/user.model";
import Profile from "../../profiles/models/profile.model";
import Property from "../../properties/models/property.model";
import Review from "../model/review.model";
import { Review as ReviewType } from "../types/types";

export class ReviewController {

    data: ReviewType;

    constructor(data: ReviewType) {
        this.data = data
    }

    static async getReview(id: number) {
        try {
            return await Review.findOne({
                where: {
                    id: id
                }
            });
        } catch (error) {
            console.warn(error);
        }

    }

    static async getReviews(page: number = 1) {
        const limit = 10;
        const offset = (page - 1) * limit;
        try {
            return await Review.findAll({
                limit,
                offset,
                include: [
                    {
                        model: User,
                        attributes: ['username'],
                        required: false,
                        include: [
                            {
                                model: Profile,
                                attributes: ['name'],
                                required: false
                            }
                        ]
                    }
                ]
            });
        } catch (error) {
            console.warn(error);
        }

    }


    static async getUserReviews(userId: any, page: number = 1) {

        const limit = 10;
        const offset = (page - 1);
        console.log('page 2', page);

        try {
            return await Review.findAndCountAll({
                limit,
                offset,
                include: [
                    {
                        model: Property,
                        required: true,
                        where: {
                            UserId: userId
                        }
                    },
                    {
                        model: User,
                        attributes: ['username'],
                        required: false,
                        include: [
                            {
                                model: Profile,
                                attributes: ['name'],
                                required: false
                            }
                        ]
                    }
                ]
            });
        } catch (error) {
            console.warn(error);
        }

    }

    async createReview() {
        try {
            return await Review.create({ ...this.data });
        } catch (error) {
            console.warn(error);
        }
    }

    async updateReview() {
        try {
            return await Review.update({ ...this.data }, { where: { id: this.data.id } });
        } catch (error) {
            console.warn(error);
        }
    }

    static async removeReview(id: number) {
        try {
            return await Review.destroy({ where: { id: id } });
        } catch (error) {
            console.warn(error);
        }
    }
}