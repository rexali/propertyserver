import express from "express";
import { getReviewsHandler } from "../handlers/getReviewsHandler";
import { createReviewHandler } from "../handlers/createReviewHandler";
import { removeReviewHandler } from "../handlers/removeReviewHandler";
import { updateReviewHandler } from "../handlers/updateReviewHandler";
import { getReviewHandler } from "../handlers/getReviewHandler";
import { getUserReviewsHandler } from "../handlers/getUserReviews";

const reviewRouter = express.Router();

reviewRouter.get("/", getReviewsHandler);
reviewRouter.get("/:id", getReviewHandler);
reviewRouter.get("/users/:userId", getUserReviewsHandler);
reviewRouter.post("/", createReviewHandler);
reviewRouter.delete("/:id", removeReviewHandler);
reviewRouter.patch("/:id", updateReviewHandler);

export default reviewRouter;