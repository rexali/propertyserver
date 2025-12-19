import { limit } from "../../../../constants/constants";
import User from "../../auth/models/user.model";
import Property from "../../properties/models/property.model";
import Cart from "../models/cart.model";
import { CartType } from "../types/types";

export class CartService {
    cart: CartType

    constructor(cart: CartType) {
        this.cart = cart;
    }

    static async getCarts(userId: number, page: number = 1) {
        try {
            const offset = (page - 1) * limit;
            return await Cart.findAll({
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

    static async getAllCarts(page: number = 1) {
        try {
            const offset = (page - 1) * limit;
            return await Cart.findAll({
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


    static async getUserCarts(userId: number, page: number = 1) {
        try {
            const offset = (page - 1) * limit;
            return await Cart.findAll({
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

    static async getProviderUsersCarts(userId: number, page: number = 1) {
        try {
            console.log(userId);
            
            const offset = (page - 1) * limit;
            return await Cart.findAndCountAll({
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

    async createCart() {
        try {
            return await Cart.create({ ...this.cart });
        } catch (error) {
            console.warn(error);
        }
    }

    static async createCarts(carts:Array<any>) {
        try {
            return await Cart.bulkCreate([...carts]);
        } catch (error) {
            console.warn(error);
        }
    }

    static async removeCart(id: number, UserId: number) {
        try {
            return await Cart.destroy({ where: { id, UserId } });
        } catch (error) {
            console.warn(error);
        }
    }

    static async clearCarts(UserId: number) {
        try {
            return await Cart.destroy({ where: { UserId } });
        } catch (error) {
            console.warn(error);
        }
    }
}