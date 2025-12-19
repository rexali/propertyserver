type BookingType = {
    id?: number,
    checkIn: Date;
    checkOut: Date;
    totalPrice: number;
    status: string;  // confirmed
    paymentStatus: string; // paid
    PropertyId: number,
    UserId: number,
    createdAt?: Date,
    updatedAt?: Date
}
export default BookingType;