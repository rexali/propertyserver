
import { ReviewController } from "../controllers/review.controller"
import { NextFunction, Request, Response } from "express";

export async function getReviewHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const {id} = req.params as unknown as {id :number};
        const review = await ReviewController.getReview(id);
        if (review !== null || undefined) {
            res.status(200).json({ status: "success", data: { review }, message: "Reviews found " })
        } else {
            res.status(404).json({ status: "fail", data: null, message: "No review(s) found" })
        }
    } catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error })
    }

}