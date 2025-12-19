import { NextFunction, Request, Response } from "express";
import Favourite from "../models/favourite.model";


export async function isExistingFavouriteHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { propertyId, userId } = req.params as unknown as { userId: number, propertyId: number };
        const favourite = await Favourite.findOne({ where: { PropertyId: propertyId, UserId: userId } });
        if (favourite !== null) {
            res.status(200).json({ status: "success", data: { favourite }, message: "Favourite found" })
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No favourite found" })
        }
    } catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error })
    }

}