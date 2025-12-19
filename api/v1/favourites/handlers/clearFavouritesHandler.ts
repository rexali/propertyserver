
import { NextFunction, Request, Response } from "express";
import { FavouriteService } from "../controllers/favourite.controller";

export async function clearFavouritesHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { userId } = req.params as unknown as { userId: number };
        const favourite = await FavouriteService.clearFavourites(userId);
        if (favourite !== null || undefined) {
            res.status(200).json({ status: "success", data: { favourite }, message: "Carts cleared" });
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No favourite cleared" });
        }
    } catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error });
    }
}