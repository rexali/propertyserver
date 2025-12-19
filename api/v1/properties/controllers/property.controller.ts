import Property from "../models/property.model";
import User from "../../auth/models/user.model";
import { limit } from "../../../../constants/constants";
import Review from "../../reviews/model/review.model";
import Profile from "../../profiles/models/profile.model";

export class PropertyController {

    data: any;

    constructor(data: any) {
        this.data = data;
    };

    async createProperty() {
        try {
            return await Property.create({ ...this.data })
        } catch (error) {
            console.warn(error);
        }
    };

    async updateProperty(id: number) {
        try {
            return await Property.update({ ...this.data }, { where: { id } })
        } catch (error) {
            console.warn(error);
        }
    };

    static async removeProperty(id: number) {
        try {
            return await Property.destroy({ where: { id: id } })
        } catch (error) {
            console.warn(error);
        }
    };

    static async getProperties(page: number = 1) {
        try {
            const offset = (page - 1) * limit;
            return await Property.findAll({
                limit,
                offset,
                include: [{
                    model: User,
                    required: false,
                    attributes: ["id", "username", "role"]
                },
                {
                    model: Review,
                    required: false
                }
                ],

            });
        } catch (error) {
            console.warn(error);
        }
    };


    static async getUserProperties(userId: any, page: number = 1) {
        try {
            const offset = (page - 1) * limit;
            return await Property.findAndCountAll({
                limit,
                offset,
                where: {
                    UserId: userId
                },
                include: [{
                    model: User,
                    required: false,
                    attributes: ["id", "username", "role"],
                    include: [
                        {
                            model: Profile,
                            required: false,
                        }
                    ]
                },
                {
                    model: Review,
                    required: false
                }
                ],

            });
        } catch (error) {
            console.warn(error);
        }
    };

    static async getProperty(id: number) {
        try {
            return await Property.findOne({
                where: { id: id },
                include: [
                    {
                        model: User,
                        required: false,
                        attributes: ["id", "username", "role"],
                        include: [
                            {
                                model: Profile,
                                required: false,
                                attributes: ['name']
                            }
                        ]
                    },
                    {
                        model: Review,
                        required: false,
                        include: [
                            {
                                model: User,
                                required: false,
                                attributes: ['username'],
                                include: [
                                    {
                                        model: Profile,
                                        required: false,
                                        attributes: ['name'],
                                    }
                                ]
                            }
                        ]
                    }
                ],
            })
        } catch (error) {
            console.warn(error);
        }
    };

}
