"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBookingsHandler = createBookingsHandler;
const booking_controller_1 = require("../controllers/booking.controller");
async function createBookingsHandler(req, res, next) {
    try {
        const { items } = req.body;
        const bookings = await booking_controller_1.BookingService.createBookings(items);
        if (bookings !== null) {
            res.status(200).json({ status: "success", data: { bookings }, message: "Bookings created" });
        }
        else {
            res.status(400).json({ status: "fail", data: null, message: "No Booking created" });
        }
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ status: "fail", data: null, message: "Error: " + error.message });
    }
}
