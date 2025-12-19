import { CartService } from "../controllers/cart.controller";
import { NextFunction, Request, Response } from "express";


export async function getProviderUsersCartsHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { userId } = req.params as unknown as { userId: number };;
        const { page } = req.query as unknown as { page: number };
        const carts = await CartService.getProviderUsersCarts(userId, page);
        if (carts?.rows !== null) {
            res.status(200).json({ status: "success", data: { carts: carts?.rows, cartCount: carts?.count }, message: "Favourites found" })
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No carts found" })
        }
    } catch (error: any) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message })
    }

}