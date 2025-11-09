import { CreationOptional, DataTypes, ForeignKey, InferAttributes, InferCreationAttributes, Model } from "sequelize";
import User from "../../auth/models/user.model";

import {sequelize } from "../../../../config";
import Property from "../../properties/models/property.model";


class Favorite extends Model<InferAttributes<Favorite>, InferCreationAttributes<Favorite>> {
    declare id: CreationOptional<number>;
    declare PropertyId: ForeignKey<number>;
    declare UserId: ForeignKey<number>;
}
// define model
Favorite.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    }
}, { sequelize, tableName: "Favorites" });

Favorite.belongsTo(User);
Favorite.belongsTo(Property);

export default Favorite;

