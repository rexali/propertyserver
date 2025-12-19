
import { CartService } from "../controllers/cart.controller";
import { NextFunction, Request, Response } from "express";


export async function removeCartHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { cartId, userId } = req.params as unknown as { cartId: number, userId: number };
        const cart = await CartService.removeCart(cartId, userId);
        if (cart !== null || undefined) {
            res.status(200).json({ status: "success", data: { cart }, message: "Cart removed " })
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No cart removed" })
        }
    } catch (error:any) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message })
    }

}