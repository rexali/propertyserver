import { CreationOptional, DataTypes, ForeignKey, InferAttributes, InferCreationAttributes, Model } from "sequelize";
import User from "../../auth/models/user.model";

import {sequelize } from "../../../../config";
import Property from "../../properties/models/property.model";


class Favourite extends Model<InferAttributes<Favourite>, InferCreationAttributes<Favourite>> {
    declare id: CreationOptional<number>;
    declare PropertyId: ForeignKey<number>;
    declare UserId: ForeignKey<number>;
}
// define model
Favourite.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    }
}, { sequelize, tableName: "Favorites" });

Favourite.belongsTo(User);
Favourite.belongsTo(Property);

export default Favourite;

