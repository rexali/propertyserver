import { NextFunction, Request, Response } from "express";
import { PropertyController } from "../controllers/property.controller";


export async function getPropertyHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { id } = req.params as unknown as { id: number };
        const property = await PropertyController.getProperty(id);
        
        if (property !== null) {
            res.status(200).json({ status: "success", data: { property }, message: "Property found" })
        } else { 
            res.status(400).json({ status: "fail", data: null, message: "No property found" })
        }
    } catch (error:any) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message })
    }
}