import { NextFunction, Request, Response } from "express";
import { PropertyController } from "../controllers/property.controller";
import Property from "../models/property.model";


export async function getUserPropertiesHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { page } = req.query;
        const { userId } = req.params;
        const properties = await PropertyController.getUserProperties(userId, page as unknown as number);
        if (properties?.rows !== null) {
            res.status(200).json({ status: "success", data: { properties:properties?.rows, propertyCount:properties?.count }, message: "Property found" })
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No property found" })
        }
    } catch (error: any) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message })
    }

}