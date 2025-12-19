import { limit } from "../../../../constants/constants";
import User from "../../auth/models/user.model";
import Property from "../../properties/models/property.model";
import Favourite from "../models/favourite.model";
import {  FavouriteType } from "../types/types";

export class FavouriteService {
    cart: FavouriteType

    constructor(cart: FavouriteType) {
        this.cart = cart;
    }

    static async getFavourites(userId: number, page: number = 1) {
        try {
            const offset = (page - 1) * limit;
            return await Favourite.findAll({
                limit,
                offset,
                where: {
                    UserId: userId
                },
                include: [
                    {
                        model: Property,
                        required: false
                    },
                    {
                        model: User,
                        attributes: ['username'],
                        required: false
                    }
                ]
            });
        } catch (error) {
            console.warn(error);
        }
    }

    static async getAllFavourites(page: number = 1) {
        try {
            const offset = (page - 1) * limit;
            return await Favourite.findAll({
                limit,
                offset,
                include: [
                    {
                        model: Property,
                        required: false
                    },
                    {
                        model: User,
                        attributes: ['username'],
                        required: false
                    }
                ]
            });
        } catch (error) {
            console.warn(error);
        }
    }


    static async getUserFavourites(userId: number, page: number = 1) {
        try {
            const offset = (page - 1) * limit;
            return await Favourite.findAll({
                limit,
                offset,
                where: {
                    UserId: userId
                },
                include: [{
                    model: Property,
                    required: false,
                    include: [
                        {
                            model: User,
                            attributes: ['username'],
                            required: false
                        }
                    ]
                }]
            });
        } catch (error) {
            console.warn(error);
        }
    }

    static async getProviderUsersFavourites(userId: any, page: number = 1) {
        try {
            console.log(userId);
            
            const offset = (page - 1) * limit;
            return await Favourite.findAndCountAll({
                limit,
                offset,
                include: [{
                    model: Property,
                    required: true,
                    where: {
                        UserId: userId
                    },
                    include: [
                        {
                            model: User,
                            attributes: ['username'],
                            required: false
                        }
                    ]
                }]
            });
        } catch (error) {
            console.warn(error);
        }
    }

    async createFavourite() {
        try {
            return await Favourite.create({ ...this.cart });
        } catch (error) {
            console.warn(error);
        }
    }

    static async createFavourites(carts:Array<any>) {
        try {
            return await Favourite.bulkCreate([...carts]);
        } catch (error) {
            console.warn(error);
        }
    }

    static async removeFavourite(id: number, UserId: number) {
        try {
            return await Favourite.destroy({ where: { id, UserId } });
        } catch (error) {
            console.warn(error);
        }
    }

    static async clearFavourites(UserId: number) {
        try {
            return await Favourite.destroy({ where: { UserId } });
        } catch (error) {
            console.warn(error);
        }
    }
}