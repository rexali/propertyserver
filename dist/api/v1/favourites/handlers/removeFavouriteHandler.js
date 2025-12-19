"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeFavouriteHandler = removeFavouriteHandler;
const favourite_controller_1 = require("../controllers/favourite.controller");
async function removeFavouriteHandler(req, res, next) {
    try {
        const { favouriteId, userId } = req.params;
        const favourite = await favourite_controller_1.FavouriteService.removeFavourite(Number(favouriteId), Number(userId));
        if (favourite !== null || undefined) {
            res.status(200).json({ status: "success", data: { favourite }, message: "Cart removed " });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "No favourite removed" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message });
    }
}
