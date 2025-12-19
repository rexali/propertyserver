import { ProfileService } from "../controllers/profile.controller"
import { NextFunction, Request, Response } from "express";
import multer from "multer";
import {uploadFiles } from "../../../../utils/uploadFile";
import Profile from "../models/profile.model";
import { filterFilesByName } from "../../properties/utils/filterFilesByName";


export async function updateProfileHandler(req: Request, res: Response, next: NextFunction) {

    uploadFiles()(req, res, async function (err) {
        if (err instanceof multer.MulterError) {
            // A Multer error occurred when uploading.
            throw new Error(err.message)
        } else if (err) {
            // An unknown error occurred when uploading.
            throw new Error(err)
        };
        // Everything went fine, send the file name and other fields to database
        try {
            const id  = req.params.id as unknown as number ;
            const files = req?.files as any;
            let image, document;

            let _image = filterFilesByName(files, "image")[0];
            let _document = filterFilesByName(files, "document")[0];

            if (_image) {
                image = _image
            } else {
                let profile = await Profile.findByPk(id);
                image = profile?.image;
            } 

             if (_document) {
                document = _document
            } else {
                let profile = await Profile.findByPk(id);
                document = profile?.document;
            } 
            
            const { _csrf, ...newData } = req.body;

            const profileService = new ProfileService({ ...newData, image, document, UserId: id });
            const [affectedCount] = await profileService.updateProfile() as [affectedCount: number];
            if (affectedCount === 1) {
                res.status(200).json({ status: "success", data: { affectedCount }, message: "Profile updated" });
            } else {
                res.status(400).json({ status: "fail", data: null, message: "Profile not updated" });
            }


        } catch (error: any) {
            res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message });
        }
    });
} 