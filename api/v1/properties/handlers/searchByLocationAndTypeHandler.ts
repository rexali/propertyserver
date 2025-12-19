import { NextFunction, Request, Response } from "express";
import Property from "../models/property.model";
import { searchFilterHelper } from "../helpers/searchFilterHelper";
import { limit } from "../../../../constants/constants";


export async function searchByLocationAndTypeHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { page, ...terms } = req.query as any;        
        const { rows, count } = await Property.findAndCountAll({});
        let plainRows = rows.map(row => row.get({ plain: true }));
        let _properties = searchFilterHelper(terms, plainRows);
        // pagination
        let start = (parseInt(page) - 1) * limit;
        let end = start + limit;
        let properties = _properties.slice(start, end);

        if (properties !== null) {
            res.status(200).json({ status: "success", data: { properties, propertyCount: count }, message: "Property found" })
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No property found" })
        }
    } catch (error: any) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message })
    }

}