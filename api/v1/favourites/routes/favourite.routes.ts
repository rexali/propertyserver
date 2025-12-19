import express from "express";

import { createFavouriteHandler } from "../handlers/createFavouriteHandler";
import { createFavouritesHandler } from "../handlers/createFavouritesHandler";
import { removeFavouriteHandler } from "../handlers/removeFavouriteHandler";
import { getUserFavouritesHandler } from "../handlers/getUserFavouritesHandler";
import { getAllFavouritesHandler } from "../handlers/getAllFavouritesHandler";
import { clearFavouritesHandler } from "../handlers/clearFavouritesHandler";
import { getProviderUsersFavouritesHandler } from "../handlers/getProviderUsersFavourites";
import { isExistingFavouriteHandler } from "../handlers/isExistingFavouriteHandler";

const favouriteRouter = express.Router();

favouriteRouter.post("/", createFavouriteHandler);
favouriteRouter.post("/many", createFavouritesHandler);
favouriteRouter.delete("/:favouriteId/users/:userId", removeFavouriteHandler);
favouriteRouter.get("/:id", getUserFavouritesHandler);
favouriteRouter.get("/", getAllFavouritesHandler);
favouriteRouter.delete("/users/:userId", clearFavouritesHandler);
favouriteRouter.get("/providers/:userId", getProviderUsersFavouritesHandler);
favouriteRouter.get("/users/:userId/property/:propertyId",isExistingFavouriteHandler);



export default favouriteRouter;