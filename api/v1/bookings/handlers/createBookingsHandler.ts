import { BookingService } from "../controllers/booking.controller"
import { NextFunction, Request, Response } from "express";

export async function createBookingsHandler(req: Request, res: Response, next: NextFunction) {
    try {

        const { items } = req.body as { items: Array<any> };

        const bookings = await BookingService.createBookings(items);

        if (bookings !== null) {

            res.status(200).json({ status: "success", data: { bookings }, message: "Bookings created" });

        } else {
            res.status(400).json({ status: "fail", data: null, message: "No Booking created" })
        }

    } catch (error: any) {
        console.log(error);
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message })
    }

}