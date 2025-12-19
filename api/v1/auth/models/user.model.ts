import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, Sequelize } from "sequelize";
import { sequelize } from "../../../../config";
import Federation from "./federation.model";
import Review from "../../reviews/model/review.model";
import Property from "../../properties/models/property.model";
import Message from "../../messages/models/message.model";
import Notification from "../../notifications/models/notification.model";
import Booking from "../../bookings/models/booking.model";
import Profile from "../../profiles/models/profile.model";
import Cart from "../../carts/models/cart.model";

class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {

    declare id: CreationOptional<number>;
    declare username: string;
    declare password: string;
    declare permission: CreationOptional<Array<string>>;
    declare status: string;
    declare role: string;
    declare code: string;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>
};

User.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    username: { // email
        type: DataTypes.STRING,
        unique: true
    },
    password: {
        type: DataTypes.STRING
    },
    role: {
        type: DataTypes.STRING
    },
    permission: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: ["read", "write"],
    },
    status: {
        type: DataTypes.ENUM("yes", "no"),
        defaultValue: 'no'
    },
    code: {
        type: DataTypes.STRING
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE
},
    {
        sequelize,
        tableName: "User"
    }

);

User.hasMany(Federation);
Federation.belongsTo(User)

User.hasMany(Property);
Property.belongsTo(User);

User.hasMany(Review);
Review.belongsTo(User);

User.hasMany(Message);
Message.belongsTo(User);

User.hasMany(Notification);
Notification.belongsTo(User)

User.hasMany(Booking);
Booking.belongsTo(User);

User.hasOne(Profile);
Profile.belongsTo(User);

User.hasOne(Cart);
Cart.belongsTo(User);

export default User;