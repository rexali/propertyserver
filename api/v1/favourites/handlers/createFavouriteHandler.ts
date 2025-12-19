import { NextFunction, Request, Response } from "express";
import { FavouriteService } from "../controllers/favourite.controller";


export async function createFavouriteHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const data = req.body;
        const favouriteService = new FavouriteService({ PropertyId: data.PropertyId, UserId: data.UserId });
        const favourite = await favouriteService.createFavourite();
        if (favourite !== null || undefined) {
            res.status(200).json({ status: "success", data: { favourite }, message: "Property saved" })
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No property saved" })
        }
    } catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error })
    }
}