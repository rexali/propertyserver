import express from "express";

import { createPropertyHandler } from "../handlers/createPropertyHandler";
import { getPropertiesHandler } from "../handlers/getPropertiesHandler";
import { getPropertyHandler } from "../handlers/getPropertyHandler";
import { updatePropertyHandler } from "../handlers/updatePropertyHandler";
import { removePropertyHandler } from "../handlers/removePropertyHandler";

const propertyRouter = express.Router();

propertyRouter.post("/", createPropertyHandler);
propertyRouter.get("/", getPropertiesHandler);
propertyRouter.get("/:id", getPropertyHandler);
propertyRouter.patch("/:id", updatePropertyHandler);
propertyRouter.delete("/:id", removePropertyHandler);

export default propertyRouter;