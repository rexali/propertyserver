import { NextFunction, Request, Response } from "express";
import { FavouriteService } from "../controllers/favourite.controller";


export async function getProviderUsersFavouritesHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { userId } = req.params;
        const { page } = req.query as unknown as { page: number };
        const favourites = await FavouriteService.getProviderUsersFavourites(userId, page);
        if (favourites?.rows !== null) {
            res.status(200).json({ status: "success", data: { favourites: favourites?.rows, cartCount: favourites?.count }, message: "Favourites found" })
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No favourites found" })
        }
    } catch (error: any) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message })
    }

}