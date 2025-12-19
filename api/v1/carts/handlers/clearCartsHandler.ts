
import { CartService } from "../controllers/cart.controller";
import { NextFunction, Request, Response } from "express";

export async function clearCartsHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { userId } = req.params as unknown as { userId: number };
        const cart = await CartService.clearCarts(userId);
        if (cart !== null || undefined) {
            res.status(200).json({ status: "success", data: { cart }, message: "Carts cleared" });
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No cart cleared" });
        }
    } catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error });
    }
}