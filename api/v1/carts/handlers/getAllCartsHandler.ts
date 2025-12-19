import { NextFunction, Request, Response } from "express";
import { CartService } from "../controllers/cart.controller";
import Cart from "../models/cart.model";


export async function getAllCartsHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { page } = req.query as unknown as { page: number }
        const carts = await CartService.getAllCarts(page);
        const cartCount = await Cart.count({ col: "id" });
        if (carts !== null) {
            res.status(200).json({ status: "success", data: { carts, cartCount }, message: "Favourites found" })
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No carts found" })
        }
    } catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error })
    }

}