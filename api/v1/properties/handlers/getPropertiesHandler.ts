import { NextFunction, Request, Response } from "express";
import { PropertyController } from "../controllers/property.controller";
import Property from "../models/property.model";


export async function getPropertiesHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { page } = req.query as unknown as { page: number };
        const properties = await PropertyController.getProperties(page);
        const propertyCount = await Property.count({col:"id"});
        if (properties !== null) {
            res.status(200).json({ status: "success", data: { properties, propertyCount }, message: "Property found" })
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No property found" })
        }
    } catch (error:any) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message })
    }

}