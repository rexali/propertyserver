import { NextFunction, Request, Response } from "express";
import { FavouriteType } from "../types/types";
import { FavouriteService } from "../controllers/favourite.controller";

export async function createFavouritesHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { cartData } = req.body as { cartData: Array<FavouriteType> };
        const favourites = await FavouriteService.createFavourites([...cartData]);

        if (favourites !== null || undefined) {
            res.status(200).json({ status: "success", data: { favourites }, message: "Properties created" })
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No property created" })
        }
    } catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error })
    }
}