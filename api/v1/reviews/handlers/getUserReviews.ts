
import { ReviewController } from "../controllers/review.controller"
import { NextFunction, Request, Response } from "express";

export async function getUserReviewsHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const page = req.query?.page ?? 1;
        const { userId } = req.params as unknown as { userId: number };
        const reviews = await ReviewController.getUserReviews(userId, page as number);
        if (reviews?.rows !== null || undefined) {
            res.status(200).json({ status: "success", data: { reviews: reviews?.rows, reviewCount: reviews?.count }, message: "Reviews found " })
        } else {
            res.status(404).json({ status: "fail", data: null, message: "No review(s) found" })
        }
    } catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error })
    }

}