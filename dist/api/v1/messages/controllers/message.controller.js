"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageService = void 0;
const message_model_1 = __importDefault(require("../models/message.model"));
const property_model_1 = __importDefault(require("../../properties/models/property.model"));
const user_model_1 = __importDefault(require("../../auth/models/user.model"));
const constants_1 = require("../../../../constants/constants");
class MessageService {
    constructor(data) {
        this.data = data;
    }
    static async getMessage(id) {
        try {
            return await message_model_1.default.findOne({
                where: {
                    id: id
                }
            });
        }
        catch (error) {
            console.warn(error);
        }
    }
    static async getMessages(page = 1) {
        const limit = 10;
        const offset = (page - 1) * limit;
        try {
            return await message_model_1.default.findAll({
                limit,
                offset,
                include: [
                    {
                        model: user_model_1.default,
                        required: false,
                        attributes: ['id', 'username']
                    },
                    {
                        model: property_model_1.default,
                        required: false,
                        attributes: ['id']
                    }
                ],
                order: [['createdAt', 'DESC']]
            });
        }
        catch (error) {
            console.warn(error);
        }
    }
    static async getUserMessages(userId, page = 1) {
        const offset = (page - 1) * constants_1.limit;
        try {
            return await message_model_1.default.findAll({
                limit: constants_1.limit,
                offset,
                where: {
                    recipientId: userId,
                    // senderId: userId
                },
                include: {
                    model: user_model_1.default,
                    required: false,
                    attributes: ['id', 'username']
                }
            });
        }
        catch (error) {
            console.warn(error);
        }
    }
    static async getUserProviderMessages(userId, page = 1) {
        const offset = (page - 1) * constants_1.limit;
        try {
            let recipientMessages = await message_model_1.default.findAll({
                limit: constants_1.limit,
                offset,
                where: {
                    recipientId: userId,
                    // senderId: userId
                },
                include: {
                    model: user_model_1.default,
                    required: false,
                    attributes: ['id', 'username']
                }
            });
            let providerMessages = await message_model_1.default.findAll({
                limit: constants_1.limit,
                offset,
                include: [
                    {
                        model: property_model_1.default,
                        required: true,
                        attributes: ['id'],
                        where: {
                            UserId: userId
                        }
                    },
                    {
                        model: user_model_1.default,
                        required: false,
                        attributes: ['id', 'username']
                    }
                ],
            });
            let _recipientMessages = recipientMessages.map(m => m.get({ plain: true }));
            let _providerMessages = providerMessages.map(m => m.get({ plain: true }));
            let combinedMessages = _recipientMessages.concat(_providerMessages);
            //    return unique ones
            return Array.from(new Set(combinedMessages.map(cm => JSON.stringify(cm)))).map(r => JSON.parse(r));
        }
        catch (error) {
            console.warn(error);
        }
    }
    async createMessage() {
        try {
            return await message_model_1.default.create({ ...this.data });
        }
        catch (error) {
            console.warn(error);
        }
    }
    async updateMessage() {
        try {
            return await message_model_1.default.update({ ...this.data }, { where: { id: this.data.id } });
        }
        catch (error) {
            console.warn(error);
        }
    }
    static async removeMessage(id) {
        try {
            return await message_model_1.default.destroy({ where: { id: id } });
        }
        catch (error) {
            console.warn(error);
        }
    }
}
exports.MessageService = MessageService;
