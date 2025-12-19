"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createFavouriteHandler = createFavouriteHandler;
const favourite_controller_1 = require("../controllers/favourite.controller");
async function createFavouriteHandler(req, res, next) {
    try {
        const data = req.body;
        const favouriteService = new favourite_controller_1.FavouriteService({ PropertyId: data.PropertyId, UserId: data.UserId });
        const favourite = await favouriteService.createFavourite();
        if (favourite !== null || undefined) {
            res.status(200).json({ status: "success", data: { favourite }, message: "Property saved" });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "No property saved" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error });
    }
}
