"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getReviewHandler = getReviewHandler;
const review_controller_1 = require("../controllers/review.controller");
async function getReviewHandler(req, res, next) {
    try {
        const { id } = req.params;
        const review = await review_controller_1.ReviewController.getReview(id);
        if (review !== null || undefined) {
            res.status(200).json({ status: "success", data: { review }, message: "Reviews found " });
        }
        else {
            res.status(404).json({ status: "fail", data: null, message: "No review(s) found" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error });
    }
}
