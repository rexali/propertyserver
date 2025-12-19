"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserReviewsHandler = getUserReviewsHandler;
const review_controller_1 = require("../controllers/review.controller");
async function getUserReviewsHandler(req, res, next) {
    try {
        const page = req.query?.page ?? 1;
        const { userId } = req.params;
        const reviews = await review_controller_1.ReviewController.getUserReviews(userId, page);
        if (reviews?.rows !== null || undefined) {
            res.status(200).json({ status: "success", data: { reviews: reviews?.rows, reviewCount: reviews?.count }, message: "Reviews found " });
        }
        else {
            res.status(404).json({ status: "fail", data: null, message: "No review(s) found" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error });
    }
}
