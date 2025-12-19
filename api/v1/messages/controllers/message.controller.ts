import { Op } from "sequelize";
import Message from "../models/message.model";
import { MessageType } from "../types/types";
import Property from "../../properties/models/property.model";
import User from "../../auth/models/user.model";
import { limit } from "../../../../constants/constants";

export class MessageService {

    data: MessageType
    constructor(data: MessageType) {
        this.data = data
    }

    static async getMessage(id: number) {
        try {
            return await Message.findOne({
                where: {
                    id: id
                }
            });
        } catch (error) {
            console.warn(error);
        }
    }

    static async getMessages(page: number = 1) {
        const limit = 10;
        const offset = (page - 1) * limit;
        try {
            return await Message.findAll({
                limit,
                offset,
                include: [
                    {
                        model: User,
                        required: false,
                        attributes: ['id', 'username']
                    },
                    {
                        model: Property,
                        required: false,
                        attributes: ['id']
                    }
                ],
                order: [['createdAt', 'DESC']]

            });
        } catch (error) {
            console.warn(error);
        }
    }


    static async getUserMessages(userId: number, page: number = 1) {
        const offset = (page - 1) * limit;
        try {
            return await Message.findAll({
                limit,
                offset,
                where: {
                    recipientId: userId,
                    // senderId: userId
                },
                include: {
                    model: User,
                    required: false,
                    attributes: ['id', 'username']
                }
            });
        } catch (error) {
            console.warn(error);
        }
    }

    static async getUserProviderMessages(userId: number, page: number = 1) {

        const offset = (page - 1) * limit;
        try {

            let recipientMessages = await Message.findAll({
                limit,
                offset,
                where: {
                    recipientId: userId,
                    // senderId: userId
                },
                include: {
                    model: User,
                    required: false,
                    attributes: ['id','username']
                }
            });

            let providerMessages = await Message.findAll({
                limit,
                offset,
                include: [
                    {
                        model: Property,
                        required: true,
                        attributes: ['id'],
                        where: {
                            UserId: userId
                        }
                    },
                    {
                        model: User,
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
        } catch (error) {
            console.warn(error);
        }

    }

    async createMessage() {
        try {
            return await Message.create({ ...this.data });
        } catch (error) {
            console.warn(error);
        }
    }

    async updateMessage() {
        try {
            return await Message.update({ ...this.data }, { where: { id: this.data.id } });
        } catch (error) {
            console.warn(error);
        }
    }

    static async removeMessage(id: number) {
        try {
            return await Message.destroy({ where: { id: id } });
        } catch (error) {
            console.warn(error);
        }
    }
}