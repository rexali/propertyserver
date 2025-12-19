"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPropertyHandler = createPropertyHandler;
const multer_1 = __importDefault(require("multer"));
const property_controller_1 = require("../controllers/property.controller");
const uploadFile_1 = require("../../../../utils/uploadFile");
const filterFilesByName_1 = require("../utils/filterFilesByName");
function createPropertyHandler(req, res, next) {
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
            // const files = req.files as any;
            let photos = (0, filterFilesByName_1.filterFilesByName)(req.files, 'photos');
            let avatar = (0, filterFilesByName_1.filterFilesByName)(req.files, 'avatar')[0];
            const { createdAt, updatedAt, agent, coordinates, amenities, ...newData } = req.body;
            const _amenities = amenities.split(',').map((item) => item.replace(/'/g, ''));
            const _agent = JSON.parse(agent);
            const _coordinates = JSON.parse(coordinates);
            const propertyController = new property_controller_1.PropertyController({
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
                res.status(200).json({ status: "success", data: { property }, message: "Property created" });
            }
            else {
                res.status(400).json({ status: "fail", data: null, message: "No property created" });
            }
        }
        catch (error) {
            res.status(500).json({ status: "fail", data: null, message: "Error: " + error });
        }
    });
}
