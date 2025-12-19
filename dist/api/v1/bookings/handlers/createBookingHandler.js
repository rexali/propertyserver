"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBookingHandler = createBookingHandler;
const booking_controller_1 = require("../controllers/booking.controller");
async function createBookingHandler(req, res, next) {
    try {
        const data = req.body;
        const bookingService = new booking_controller_1.BookingService({ ...data });
        const booking = await bookingService.createBooking();
        if (booking !== null) {
            res.status(200).json({ status: "success", data: { booking }, message: "Booking created" });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "Booking not created" });
        }
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message });
    }
}
