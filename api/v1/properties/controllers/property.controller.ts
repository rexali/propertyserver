import { Op } from "sequelize";
// import Property from "../../rooms/models/room.model";
import Property from "../models/property.model";
import { Terms } from "../types/types";
import User from "../../auth/models/user.model";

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

    async updateProperty(id:number) {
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
            const offset = (page - 1) * 10;
            return await Property.findAll({
                limit: 10,
                offset,
                include: {
                    model: User,
                    attributes: ["id", "username", "role"]
                },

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
                        attributes: ["id", "username", "role"]
                    },
                ],
            })
        } catch (error) {
            console.warn(error);
        }
    };

    static async getPropertyRooms(id: number, page: number = 1) {
        try {
            const offset = (page - 1) * 10;
            return await Property.findAll({
                limit: 10,
                offset,
                where: { id: id },
                include: [
                    {
                        model: User,
                        attributes: ["id", "username", "role"]
                    },
                    {
                        model: Property,
                    }
                ],

            })
        } catch (error) {
            console.warn(error);
        }
    };

    static async searchProperties(terms: Terms, page: number = 1) {
        const offset = (page - 1) * 10;
        try {
            return await Property.findAll({
                limit: 10,
                offset,
                where: {
                    location: {
                        [Op.like]: `${terms.location}%`,
                    }
                },
                include: Property
            });
        } catch (error) {
            console.warn(error);
        }
    };
}
