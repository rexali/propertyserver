import { NextFunction, Request, Response } from "express";
import { CartService } from "../controllers/cart.controller";
import Cart from "../models/cart.model";


export async function getUserCartsHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { userId } = req.params as unknown as { userId: number };
        const { page } = req.query as unknown as { page: number };
        const cartCount = await Cart.count({ col: "id" });
        const carts = await CartService.getUserCarts(userId, page);
        if (carts !== null) {
            res.status(200).json({ status: "success", data: { carts, cartCount }, message: "Favourites found" })
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No carts found" })
        }
    } catch (error: any) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message })
    }

}