"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createFavouritesHandler = createFavouritesHandler;
const favourite_controller_1 = require("../controllers/favourite.controller");
async function createFavouritesHandler(req, res, next) {
    try {
        const { cartData } = req.body;
        const favourites = await favourite_controller_1.FavouriteService.createFavourites([...cartData]);
        if (favourites !== null || undefined) {
            res.status(200).json({ status: "success", data: { favourites }, message: "Properties created" });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "No property created" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error });
    }
}
