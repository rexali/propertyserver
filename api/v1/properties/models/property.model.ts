import {
    CreationOptional,
    DataTypes,
    ForeignKey,
    InferAttributes,
    InferCreationAttributes,
    Model
} from "sequelize";

import { sequelize } from "../../../../config";
import { Agent, Coordinate } from "../types/types";
import Message from "../../messages/models/message.model";
import Review from "../../reviews/model/review.model";
import Booking from "../../bookings/models/booking.model";
import Cart from "../../carts/models/cart.model";


class Property extends Model<InferAttributes<Property>, InferCreationAttributes<Property>> {
    declare id: CreationOptional<number>;
    declare title: string;
    declare price: number;
    declare location: string;
    declare bedrooms: number;
    declare bathrooms: number;
    declare area: number;
    declare type: string; // 'apartment' | 'house' | 'condo' | 'villa' | 'townhouse';
    declare status: string; // for_sale, for_rent
    declare images: Array<string>;
    declare description: string;
    declare amenities: Array<string>;
    declare agent: Agent;
    declare isSponsored: boolean;
    declare isFeatured: boolean;
    declare availability: boolean;
    declare UserId: ForeignKey<number>;
    declare coordinates: CreationOptional<Coordinate>;
    declare address: string;
    declare localGovt: string;
    declare state: string;
    declare country: string;
    declare sku: CreationOptional<string>;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}
// define model SKU-1762540050970-623445935
Property.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        type: DataTypes.STRING
    },
    sku: {
        type: DataTypes.STRING,
        defaultValue: "SKU-" + Date.now() + '-' + Math.round(Math.random() * 1E9)
    },
    price: {
        type: DataTypes.INTEGER
    },
    location: {
        type: DataTypes.STRING
    },
    bathrooms: {
        type: DataTypes.INTEGER
    },
    bedrooms: {
        type: DataTypes.INTEGER
    },
    area: {
        type: DataTypes.INTEGER
    },
    type: {
        type: DataTypes.STRING
    },
    status: {
        type: DataTypes.STRING
    },
    images: {
        type: DataTypes.ARRAY(DataTypes.STRING)
    },
    description: {
        type: DataTypes.TEXT
    },
    amenities: {
        type: DataTypes.ARRAY(DataTypes.STRING)
    },
    agent: {
        type: DataTypes.JSON,
    },
    isFeatured: {
        type: DataTypes.BOOLEAN
    },
    availability: {
        type: DataTypes.BOOLEAN,
        defaultValue:false
    },
    isSponsored: {
        type: DataTypes.BOOLEAN
    },
    coordinates: {
        type: DataTypes.JSON,
    },
    createdAt: DataTypes.DATE,

    updatedAt: DataTypes.DATE,
    address: {
        type: DataTypes.STRING
    },
    localGovt: {
        type: DataTypes.STRING
    },
    state: {
        type: DataTypes.STRING
    },
    country: {
        type: DataTypes.STRING
    }
}, { sequelize, tableName: "Property" });

Property.hasMany(Message);
Message.belongsTo(Property);

Property.hasMany(Review);
Review.belongsTo(Property);

Property.hasMany(Booking);
Booking.belongsTo(Property);



export default Property;

