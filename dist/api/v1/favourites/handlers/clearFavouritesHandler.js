"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clearFavouritesHandler = clearFavouritesHandler;
const favourite_controller_1 = require("../controllers/favourite.controller");
async function clearFavouritesHandler(req, res, next) {
    try {
        const { userId } = req.params;
        const favourite = await favourite_controller_1.FavouriteService.clearFavourites(userId);
        if (favourite !== null || undefined) {
            res.status(200).json({ status: "success", data: { favourite }, message: "Carts cleared" });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "No favourite cleared" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error });
    }
}
