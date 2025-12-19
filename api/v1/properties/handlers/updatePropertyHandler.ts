import { NextFunction, Request, Response } from "express";
import multer from "multer";
import { uploadFiles } from "../../../../utils/uploadFile";
import { PropertyController } from "../controllers/property.controller";
import Property from "../models/property.model";
import { filterFilesByName } from "../utils/filterFilesByName";


export async function updatePropertyHandler(req: Request, res: Response, next: NextFunction) {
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
            const { id } = req.params as unknown as { id: number };
            const files = req?.files as any;

            let images, avatar;

            let _images = filterFilesByName(files, "photos");
            let _avatar = filterFilesByName(files, "avatar")[0] ?? undefined;

            if (_images?.length) {
                images = _images
            } else {
                let property = await Property.findByPk(id);
                images = property?.images;
            }
            if (_avatar) {
                avatar = _avatar
            } else {
                let property = await Property.findByPk(id);
                avatar = JSON.parse(property?.agent as any).avatar;
            }

            const { createdAt, updatedAt, agent, coordinates, amenities, ...newData } = req.body as any;

            const _amenities = amenities.split(',').map((item: any) => item.replace(/'/g, ''));
            const _agent = JSON.parse(agent);
            const _coordinates = JSON.parse(coordinates);

            const propertyController = new PropertyController({
                ...newData,
                images,
                amenities: _amenities,
                agent: {
                    ..._agent,
                    avatar
                },
                coordinates: {
                    ..._coordinates
                }
            });
            const [affectedCount] = await propertyController.updateProperty(id) as [affectedCount: number];
            if (affectedCount === 1) {
                res.status(200).json({ status: "success", data: { affectedCount }, message: "Room updated" })
            } else {
                res.status(400).json({ status: "fail", data: null, message: "No property updated" })
            }
        } catch (error: any) {
            console.log(error);
            res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message });
            
        }
    });


} 