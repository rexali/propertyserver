"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProviderUsersFavouritesHandler = getProviderUsersFavouritesHandler;
const favourite_controller_1 = require("../controllers/favourite.controller");
async function getProviderUsersFavouritesHandler(req, res, next) {
    try {
        const { userId } = req.params;
        const { page } = req.query;
        const favourites = await favourite_controller_1.FavouriteService.getProviderUsersFavourites(userId, page);
        if (favourites?.rows !== null) {
            res.status(200).json({ status: "success", data: { favourites: favourites?.rows, cartCount: favourites?.count }, message: "Favourites found" });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "No favourites found" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message });
    }
}
