import { NextFunction, Request, Response } from "express";
import { CartService } from "../controllers/cart.controller";
import { CartType } from "../types/types";

export async function createCartsHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { cartData } = req.body as { cartData: Array<CartType> };
        const carts = await CartService.createCarts([...cartData]);

        if (carts !== null || undefined) {
            res.status(200).json({ status: "success", data: { carts }, message: "Properties created" })
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No property created" })
        }
    } catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error })
    }
}