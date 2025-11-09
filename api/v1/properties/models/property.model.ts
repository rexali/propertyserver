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
    declare UserId: ForeignKey<number>;
    declare coordinates: CreationOptional<Coordinate>;
    declare address: string;
    declare localGovt: string;
    declare state: string;
    declare country: string;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}
// define model
Property.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        type: DataTypes.STRING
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
        type: DataTypes.JSON
    },
    isFeatured: {
        type: DataTypes.BOOLEAN
    },
    isSponsored: {
        type: DataTypes.BOOLEAN
    },
    coordinates: {
        type: DataTypes.JSON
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


export default Property;

