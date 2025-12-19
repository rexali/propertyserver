import { NextFunction, Request, Response } from "express";
import Cart from "../models/cart.model";


export async function isExistingCartHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { propertyId, userId } = req.params as unknown as { userId: number, propertyId: number };
        const cart = await Cart.findOne({ where: { PropertyId: propertyId, UserId: userId } });
        if (cart !== null) {
            res.status(200).json({ status: "success", data: { cart }, message: "Cart found" })
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No cart found" })
        }
    } catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error })
    }

}