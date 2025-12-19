import express from "express";
import { createBookingHandler } from "../handlers/createBookingHandler";
import { updateBookingHandler } from "../handlers/updateBookingHandler";
import { cancelBookingHandler } from "../handlers/cancelBookingHandler";
import { getBookingsHandler } from "../handlers/getBookingsHandler";
import { getUserBookingsHandler } from "../handlers/getUserBookingsHandler";
import { isBookedHandler } from "../handlers/isBookedHandler";
import { createBookingsHandler } from "../handlers/createBookingsHandler";

const bookingRouter = express.Router();

bookingRouter.post("/", createBookingHandler);
bookingRouter.post("/many", createBookingsHandler);
bookingRouter.patch("/:id",updateBookingHandler);
bookingRouter.put("/:id",cancelBookingHandler);
bookingRouter.get("/:id",getUserBookingsHandler);
bookingRouter.get("/",getBookingsHandler);
bookingRouter.get("/users/:userId/properties/:propertyId",isBookedHandler);


export default bookingRouter;