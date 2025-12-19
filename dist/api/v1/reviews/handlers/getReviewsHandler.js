"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getReviewsHandler = getReviewsHandler;
const review_controller_1 = require("../controllers/review.controller");
const review_model_1 = __importDefault(require("../model/review.model"));
async function getReviewsHandler(req, res, next) {
    try {
        const page = req.query?.page ?? 1;
        const reviews = await review_controller_1.ReviewController.getReviews(page);
        const reviewCount = review_model_1.default.count({ col: 'id' });
        if (reviews !== null || undefined) {
            res.status(200).json({ status: "success", data: { reviews, reviewCount }, message: "Reviews found " });
        }
        else {
            res.status(404).json({ status: "fail", data: null, message: "No review(s) found" });
        }
    }
    catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error });
    }
}
