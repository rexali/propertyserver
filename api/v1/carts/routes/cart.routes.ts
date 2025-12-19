import express from "express";

import { createCartHandler } from "../handlers/createCartHandler";
import { removeCartHandler } from "../handlers/removeCartHandler";
import { getUserCartsHandler } from "../handlers/getUserCartsHandler";
import { getAllCartsHandler } from "../handlers/getAllCartsHandler";
import { clearCartsHandler } from "../handlers/clearCartsHandler";
import { getProviderUsersCartsHandler } from "../handlers/getProviderUsersCarts";
import { createCartsHandler } from "../handlers/createCartsHandler";
import { isExistingCartHandler } from "../handlers/isExistingCartHandler";

const cartRouter = express.Router();

cartRouter.post("/", createCartHandler);
cartRouter.post("/many", createCartsHandler);
cartRouter.delete("/:cartId/users/:userId", removeCartHandler);
cartRouter.get("/users/:userId", getUserCartsHandler);
cartRouter.get("/", getAllCartsHandler);
cartRouter.delete("/users/:userId", clearCartsHandler);
cartRouter.get("/providers/:userId", getProviderUsersCartsHandler);
cartRouter.get("/users/:userId/property/:propertyId",isExistingCartHandler);



export default cartRouter;