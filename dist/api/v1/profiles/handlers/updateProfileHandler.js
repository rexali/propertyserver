"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProfileHandler = updateProfileHandler;
const profile_controller_1 = require("../controllers/profile.controller");
const multer_1 = __importDefault(require("multer"));
const uploadFile_1 = require("../../../../utils/uploadFile");
const profile_model_1 = __importDefault(require("../models/profile.model"));
const filterFilesByName_1 = require("../../properties/utils/filterFilesByName");
async function updateProfileHandler(req, res, next) {
    (0, uploadFile_1.uploadFiles)()(req, res, async function (err) {
        if (err instanceof multer_1.default.MulterError) {
            // A Multer error occurred when uploading.
            throw new Error(err.message);
        }
        else if (err) {
            // An unknown error occurred when uploading.
            throw new Error(err);
        }
        ;
        // Everything went fine, send the file name and other fields to database
        try {
            const id = req.params.id;
            const files = req?.files;
            let image, document;
            let _image = (0, filterFilesByName_1.filterFilesByName)(files, "image")[0];
            let _document = (0, filterFilesByName_1.filterFilesByName)(files, "document")[0];
            if (_image) {
                image = _image;
            }
            else {
                let profile = await profile_model_1.default.findByPk(id);
                image = profile?.image;
            }
            if (_document) {
                document = _document;
            }
            else {
                let profile = await profile_model_1.default.findByPk(id);
                document = profile?.document;
            }
            const { _csrf, ...newData } = req.body;
            const profileService = new profile_controller_1.ProfileService({ ...newData, image, document, UserId: id });
            const [affectedCount] = await profileService.updateProfile();
            if (affectedCount === 1) {
                res.status(200).json({ status: "success", data: { affectedCount }, message: "Profile updated" });
            }
            else {
                res.status(400).json({ status: "fail", data: null, message: "Profile not updated" });
            }
        }
        catch (error) {
            res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message });
        }
    });
}
