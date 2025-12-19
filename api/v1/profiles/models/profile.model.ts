import { CreationOptional, DataTypes, ForeignKey, InferAttributes, InferCreationAttributes, Model } from "sequelize";
import { sequelize } from "../../../../config";
import User from "../../auth/models/user.model";

class Profile extends Model<InferAttributes<Profile>, InferCreationAttributes<Profile>> {
    declare id: CreationOptional<number>;
    declare name: CreationOptional<string>;
    declare image: CreationOptional<string>;
    declare document: CreationOptional<string>;
    declare certificates: CreationOptional<string>;
    declare bio: CreationOptional<string>;
    declare phone: CreationOptional<string>;
    declare dateOfBirth: CreationOptional<Date>;
    declare address: CreationOptional<string>;
    declare localGovt: CreationOptional<string>;
    declare state: CreationOptional<string>;
    declare country: CreationOptional<string>;
    declare UserId: ForeignKey<number>;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}
// define model
Profile.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING
    },
    bio: {
        type: DataTypes.STRING
    },
    certificates: {
        type: DataTypes.STRING
    },
    UserId: {
        type: DataTypes.INTEGER,
    },
    image: {
        type: DataTypes.STRING
    },
    document: {
        type: DataTypes.STRING
    },
    phone: {
        type: DataTypes.STRING
    },
    dateOfBirth: {
        type: DataTypes.DATE
    },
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
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
}, { sequelize, tableName: "Profile" });

export default Profile;

