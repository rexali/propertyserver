import { CreationOptional, DataTypes, ForeignKey, InferAttributes, InferCreationAttributes, Model } from "sequelize";

import { sequelize } from "../../../../config";
import User from "../../auth/models/user.model";
import Property from "../../properties/models/property.model";

class Review extends Model<InferAttributes<Review>, InferCreationAttributes<Review>> {
    declare id: CreationOptional<number>;
    declare PropertyId: ForeignKey<number>;
    declare UserId: ForeignKey<number>;
    declare content: string;
    declare rating: number;
    declare updatedAt: CreationOptional<Date>;
    declare createdAt: CreationOptional<Date>;
}
// define model
Review.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    PropertyId: {
        type: DataTypes.INTEGER
    },
    content: {
        type: DataTypes.STRING
    },
    UserId: {
        type: DataTypes.INTEGER
    },
    rating: {
        type: DataTypes.FLOAT,
        defaultValue: 0.0
    },

    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE

}, { sequelize, tableName: "Review" });


export default Review

