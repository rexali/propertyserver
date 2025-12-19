import { NextFunction, Request, Response } from "express";
import { CartService } from "../controllers/cart.controller";


export async function createCartHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const data = req.body;
        const cartService = new CartService({ PropertyId: data.PropertyId, UserId: data.UserId });
        const cart = await cartService.createCart();
        if (cart !== null || undefined) {
            res.status(200).json({ status: "success", data: { cart }, message: "Property saved" })
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No property saved" })
        }
    } catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error })
    }
}