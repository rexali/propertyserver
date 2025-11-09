import { NextFunction, Request, Response } from "express";
import { PropertyController } from "../controllers/property.controller";


export async function removePropertyHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { id } = req.params as unknown as {id:number};
        const property = await PropertyController.removeProperty(id);
        if (property !== null) {
            res.status(200).json({ status: "success", data: { property }, message: "Hotel deleted" })
        } else {
            res.status(200).json({ status: "success", data: null, message: "No property deleted" })
        }
    } catch (error) {
        res.status(500).json({ status: "failure", data: null, message: "Error: " + error })
    }
}