import { NextFunction, Request, Response } from "express";
import Booking from "../models/booking.model";


export async function isBookedHandler(req: Request, res: Response, next: NextFunction) {
    try {
        const { propertyId, userId } = req.params as unknown as { userId: number, propertyId: number };
        const booking = await Booking.findOne({ where: { PropertyId: propertyId, UserId: userId } });
        if (booking !== null) {
            res.status(200).json({ status: "success", data: { booking }, message: "Booking found" })
        } else {
            res.status(400).json({ status: "fail", data: null, message: "No booking found" })
        }
    } catch (error) {
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error })
    }

}