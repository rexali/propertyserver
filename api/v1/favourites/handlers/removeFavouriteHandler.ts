
import { NextFunction, Request, Response } from "express";
import { FavouriteService } from "../controllers/favourite.controller";


export async function removeFavouriteHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { favouriteId, userId } = req.params as unknown as { favouriteId: any, userId: any };
        const favourite = await FavouriteService.removeFavourite(Number(favouriteId), Number(userId));
        if (favourite !== null || undefined) {
            res.status(200).json({ status: "success", data: { favourite }, message: "Cart removed " })
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No favourite removed" })
        }
    } catch (error:any) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message })
    }

}