import express from "express";

import { createPropertyHandler } from "../handlers/createPropertyHandler";
import { getPropertiesHandler } from "../handlers/getPropertiesHandler";
import { getPropertyHandler } from "../handlers/getPropertyHandler";
import { updatePropertyHandler } from "../handlers/updatePropertyHandler";
import { removePropertyHandler } from "../handlers/removePropertyHandler";
import { getUserPropertiesHandler } from "../handlers/getUserPropertiesHandler";

const propertyRouter = express.Router();

propertyRouter.post("/", createPropertyHandler);
propertyRouter.get("/", getPropertiesHandler);
propertyRouter.get("/users/:userId", getUserPropertiesHandler);
propertyRouter.get("/:id", getPropertyHandler);
propertyRouter.patch("/:id", updatePropertyHandler);
propertyRouter.delete("/:id", removePropertyHandler);

export default propertyRouter;