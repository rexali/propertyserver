import { CreationOptional, DataTypes, ForeignKey, InferAttributes, InferCreationAttributes, Model } from "sequelize";
import User from "../../auth/models/user.model";

import {sequelize } from "../../../../config";
import Property from "../../properties/models/property.model";


class Cart extends Model<InferAttributes<Cart>, InferCreationAttributes<Cart>> {
    declare id: CreationOptional<number>;
    declare PropertyId: ForeignKey<number>;
    declare UserId: ForeignKey<number>;
}
// define model
Cart.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    }
}, { sequelize, tableName: "Cart" });

Cart.belongsTo(Property);

export default Cart;

