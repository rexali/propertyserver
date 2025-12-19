import { NextFunction, Request, Response } from "express";
import { FavouriteService } from "../controllers/favourite.controller";
import Favourite from "../models/favourite.model";


export async function getAllFavouritesHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { page } = req.query as unknown as { page: number }
        const favourites = await FavouriteService.getAllFavourites(page);
        const favouriteCount = await Favourite.count({ col: "id" });
        if (favourites !== null) {
            res.status(200).json({ status: "success", data: { favourites, favouriteCount }, message: "Favourites found" })
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No favourites found" })
        }
    } catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error })
    }

}