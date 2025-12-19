"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updatePropertyHandler = updatePropertyHandler;
const multer_1 = __importDefault(require("multer"));
const uploadFile_1 = require("../../../../utils/uploadFile");
const property_controller_1 = require("../controllers/property.controller");
const property_model_1 = __importDefault(require("../models/property.model"));
const filterFilesByName_1 = require("../utils/filterFilesByName");
async function updatePropertyHandler(req, res, next) {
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
            const { id } = req.params;
            const files = req?.files;
            let images, avatar;
            let _images = (0, filterFilesByName_1.filterFilesByName)(files, "photos");
            let _avatar = (0, filterFilesByName_1.filterFilesByName)(files, "avatar")[0] ?? undefined;
            if (_images?.length) {
                images = _images;
            }
            else {
                let property = await property_model_1.default.findByPk(id);
                images = property?.images;
            }
            if (_avatar) {
                avatar = _avatar;
            }
            else {
                let property = await property_model_1.default.findByPk(id);
                avatar = JSON.parse(property?.agent).avatar;
            }
            const { createdAt, updatedAt, agent, coordinates, amenities, ...newData } = req.body;
            const _amenities = amenities.split(',').map((item) => item.replace(/'/g, ''));
            const _agent = JSON.parse(agent);
            const _coordinates = JSON.parse(coordinates);
            const propertyController = new property_controller_1.PropertyController({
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
            const [affectedCount] = await propertyController.updateProperty(id);
            if (affectedCount === 1) {
                res.status(200).json({ status: "success", data: { affectedCount }, message: "Room updated" });
            }
            else {
                res.status(400).json({ status: "fail", data: null, message: "No property updated" });
            }
        }
        catch (error) {
            console.log(error);
            res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message });
        }
    });
}
