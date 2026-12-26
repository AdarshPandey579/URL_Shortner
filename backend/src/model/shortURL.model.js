import mongoose from "mongoose";

const shortURLSchema = new mongoose.Schema(
    {
        originalUrl: {
            type: String,
            required: true,
            unique: true,
            index: true,
        },
        shortUrl: {
            type: String,
            required: true,
            index: true,
            unique: true
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        }
    },
);

const shortURLModel = mongoose.model('ShortURL', shortURLSchema);

export default shortURLModel;