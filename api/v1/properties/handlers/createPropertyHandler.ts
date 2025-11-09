import { NextFunction, Request, Response } from "express";
import multer from "multer";
import { PropertyController } from "../controllers/property.controller";
import { uploadFiles } from "../../../../utils/uploadFile";
import Property from "../models/property.model";
import { filterFilesByName } from "../utils/filterFilesByName";


export function createPropertyHandler(req: Request, res: Response, next: NextFunction) {
    uploadFiles()(req, res, async function (err: any) {
        if (err instanceof multer.MulterError) {
            // A Multer error occurred when uploading.
            throw new Error(err.message)
        } else if (err) {
            // An unknown error occurred when uploading.
            throw new Error(err)
        };
        // Everything went fine, send the file name and other fields to database
        try {
            // const files = req.files as any;
            let photos = filterFilesByName(req.files, 'photos');
            let avatar = filterFilesByName(req.files, 'avatar')[0];
            const { createdAt, updatedAt, agent, coordinates, amenities, ...newData } = req.body as any;
            const _amenities = amenities.split(',').map((item: any) => item.replace(/'/g, ''));
            const _agent = JSON.parse(agent);
            const _coordinates = JSON.parse(coordinates);
            const propertyController = new PropertyController({
                ...newData,
                images: photos,
                amenities: _amenities,
                agent: {
                    ..._agent,
                    avatar
                },
                coordinates: {
                    ..._coordinates
                }

            });
            const property = await propertyController.createProperty();
            if (property !== null) {
                res.status(200).json({ status: "success", data: { property }, message: "Property created" })
            } else {
                res.status(400).json({ status: "fail", data: null, message: "No property created" })
            }
        } catch (error) {
            res.status(500).json({ status: "fail", data: null, message: "Error: " + error })
        }
    });
}